const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);

// Environment configuration
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

const io = socketIo(server, {
  cors: {
    origin: [CLIENT_URL, "https://polling-system-henna.vercel.app", "https://client-bl7j247j3-buddyzishu32-gmailcom-s-team.vercel.app"],
    methods: ["GET", "POST"],
    credentials: true
  }
});

app.use(cors({
  origin: [CLIENT_URL, "https://polling-system-henna.vercel.app", "https://client-bl7j247j3-buddyzishu32-gmailcom-s-team.vercel.app"],
  credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Polling System Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Data persistence
const DATA_DIR = path.join(__dirname, 'data');
const CHAT_FILE = path.join(DATA_DIR, 'chat.json');
const POLLS_FILE = path.join(DATA_DIR, 'polls.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load persistent data
function loadData() {
  try {
    if (fs.existsSync(CHAT_FILE)) {
      const chatData = fs.readFileSync(CHAT_FILE, 'utf8');
      chatMessages = JSON.parse(chatData);
    }
    if (fs.existsSync(POLLS_FILE)) {
      const pollsData = fs.readFileSync(POLLS_FILE, 'utf8');
      const data = JSON.parse(pollsData);
      pollHistory = data.pollHistory || [];
    }
  } catch (error) {
    console.error('Error loading persistent data:', error);
  }
}

// Save data to files
function saveData() {
  try {
    fs.writeFileSync(CHAT_FILE, JSON.stringify(chatMessages, null, 2));
    fs.writeFileSync(POLLS_FILE, JSON.stringify({ pollHistory }, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

// Load data on startup
loadData();

// In-memory storage (in production, use a database)
let currentPoll = null;
let students = new Map();
let pollHistory = [];
let chatMessages = [];

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle role selection
  socket.on('select-role', (data) => {
    socket.role = data.role;
    socket.name = data.name;
    
    if (data.role === 'student') {
      students.set(socket.id, {
        id: socket.id,
        name: data.name,
        hasAnswered: false,
        currentAnswer: null
      });
    }
    
    socket.emit('role-selected', { role: data.role, name: data.name });
    
    // Send current state to the user
    if (currentPoll) {
      socket.emit('poll-update', currentPoll);
    }
    
    // Send student list to teacher
    if (socket.role === 'teacher') {
      socket.emit('students-update', Array.from(students.values()));
    }
  });

  // Handle poll creation
  socket.on('create-poll', (data) => {
    if (socket.role !== 'teacher') return;
    
    const pollId = uuidv4();
    // Set startTime slightly in the past to account for processing delay
    const startTime = Date.now() - 100; // 100ms buffer
    currentPoll = {
      id: pollId,
      question: data.question,
      options: data.options,
      timeLimit: data.timeLimit || 60,
      startTime: startTime,
      results: {},
      isActive: true,
      correctAnswer: data.correctAnswer
    };
    
    // Initialize results
    data.options.forEach((option, index) => {
      currentPoll.results[index] = 0;
    });
    
    // Reset student answers
    students.forEach(student => {
      student.hasAnswered = false;
      student.currentAnswer = null;
    });
    
    io.emit('poll-created', currentPoll);
    
    // Start timer
    setTimeout(() => {
      if (currentPoll && currentPoll.id === pollId) {
        currentPoll.isActive = false;
        io.emit('poll-ended', currentPoll);
        
        // Save to history
        pollHistory.push({
          ...currentPoll,
          endTime: Date.now(),
          totalStudents: students.size
        });
      }
    }, currentPoll.timeLimit * 1000);
  });

  // Handle student answer submission
  socket.on('submit-answer', (data) => {
    if (socket.role !== 'student' || !currentPoll || !currentPoll.isActive) return;
    
    const student = students.get(socket.id);
    if (!student || student.hasAnswered) return;
    
    student.hasAnswered = true;
    student.currentAnswer = data.answerIndex;
    
    // Update results
    if (currentPoll.results[data.answerIndex] !== undefined) {
      currentPoll.results[data.answerIndex]++;
    }
    
    // Send updated results to all clients
    io.emit('poll-update', currentPoll);
    
    // Send students update to teacher
    io.emit('students-update', Array.from(students.values()));
    
    // Check if all students have answered
    const allAnswered = Array.from(students.values()).every(s => s.hasAnswered);
    if (allAnswered && students.size > 0) {
      currentPoll.isActive = false;
      io.emit('poll-ended', currentPoll);
      
      // Save to history
      pollHistory.push({
        ...currentPoll,
        endTime: Date.now(),
        totalStudents: students.size
      });
      saveData(); // Persist poll history
    }
  });

  // Handle asking new question
  socket.on('ask-new-question', (data) => {
    if (socket.role !== 'teacher') return;
    
    // Check if we can ask a new question
    const canAskNew = !currentPoll || 
                     !currentPoll.isActive || 
                     Array.from(students.values()).every(s => s.hasAnswered);
    
    if (canAskNew) {
      socket.emit('can-ask-new-question', true);
    } else {
      socket.emit('can-ask-new-question', false);
    }
  });

  // Handle student removal
  socket.on('remove-student', (studentId) => {
    if (socket.role !== 'teacher') return;
    
    const student = students.get(studentId);
    if (student) {
      students.delete(studentId);
      io.to(studentId).emit('kicked-out');
      io.emit('students-update', Array.from(students.values()));
    }
  });

  // Handle chat messages
  socket.on('send-message', (data) => {
    try {
      const message = {
        id: uuidv4(),
        senderId: socket.id,
        senderName: socket.name,
        role: socket.role,
        message: data.message,
        timestamp: Date.now()
      };
      
      chatMessages.push(message);
      saveData(); // Persist chat messages
      io.emit('new-message', message);
    } catch (error) {
      console.error('Error handling chat message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Handle poll history request
  socket.on('get-poll-history', () => {
    if (socket.role === 'teacher') {
      socket.emit('poll-history', pollHistory);
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    if (socket.role === 'student') {
      students.delete(socket.id);
      io.emit('students-update', Array.from(students.values()));
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${NODE_ENV}`);
  console.log(`Client URL: ${CLIENT_URL}`);
});
