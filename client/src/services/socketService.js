import { io } from 'socket.io-client';
import config from '../config/environment';

class SocketService {
  constructor() {
    this.socket = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
  }

  connect() {
    this.socket = io(config.SOCKET_URL, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: this.reconnectDelay,
      timeout: 20000,
    });

    // Add connection event listeners
    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Disconnected from server:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      this.reconnectAttempts++;
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    return this.socket;
  }

  // Auth events
  selectRole(role, name) {
    this.socket.emit('select-role', { role, name });
  }

  // Poll events
  createPoll(pollData) {
    try {
      if (this.isConnected()) {
        this.socket.emit('create-poll', pollData);
      } else {
        this.queueMessage('create-poll', pollData);
        throw new Error('Not connected to server');
      }
    } catch (error) {
      console.error('Error creating poll:', error);
      throw error;
    }
  }

  submitAnswer(answerIndex) {
    try {
      if (this.isConnected()) {
        this.socket.emit('submit-answer', { answerIndex });
      } else {
        this.queueMessage('submit-answer', { answerIndex });
        throw new Error('Not connected to server');
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      throw error;
    }
  }

  askNewQuestion() {
    this.socket.emit('ask-new-question');
  }

  removeStudent(studentId) {
    this.socket.emit('remove-student', studentId);
  }

  getPollHistory() {
    this.socket.emit('get-poll-history');
  }

  // Chat events
  sendMessage(message) {
    this.socket.emit('send-message', { message });
  }

  // Event listeners
  onRoleSelected(callback) {
    this.socket.on('role-selected', callback);
  }

  onPollCreated(callback) {
    this.socket.on('poll-created', callback);
  }

  onPollUpdate(callback) {
    this.socket.on('poll-update', callback);
  }

  onPollEnded(callback) {
    this.socket.on('poll-ended', callback);
  }

  onStudentsUpdate(callback) {
    this.socket.on('students-update', callback);
  }

  onCanAskNewQuestion(callback) {
    this.socket.on('can-ask-new-question', callback);
  }

  onKickedOut(callback) {
    this.socket.on('kicked-out', callback);
  }

  onNewMessage(callback) {
    this.socket.on('new-message', callback);
  }

  onPollHistory(callback) {
    this.socket.on('poll-history', callback);
  }

  // Remove listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }

  isConnected() {
    return this.socket && this.socket.connected;
  }

  getConnectionStatus() {
    if (!this.socket) return 'disconnected';
    return this.socket.connected ? 'connected' : 'disconnected';
  }

  // Offline message queue
  queueMessage(type, data) {
    const messages = JSON.parse(localStorage.getItem('offlineMessages') || '[]');
    messages.push({ type, data, timestamp: Date.now() });
    localStorage.setItem('offlineMessages', JSON.stringify(messages));
  }

  // Process queued messages when connection is restored
  processQueuedMessages() {
    const messages = JSON.parse(localStorage.getItem('offlineMessages') || '[]');
    if (messages.length > 0 && this.isConnected()) {
      messages.forEach(msg => {
        this.socket.emit(msg.type, msg.data);
      });
      localStorage.removeItem('offlineMessages');
    }
  }
}

const socketServiceInstance = new SocketService();
export default socketServiceInstance;
