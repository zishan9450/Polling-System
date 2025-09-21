import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeChat } from '../store/slices/chatSlice';
import socketService from '../services/socketService';

const ChatPopup = () => {
  const dispatch = useDispatch();
  const { messages, isOpen } = useSelector((state) => state.chat);
  const { role } = useSelector((state) => state.auth);
  const { students } = useSelector((state) => state.poll);
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      socketService.sendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleKickStudent = (studentId) => {
    if (window.confirm('Are you sure you want to remove this student?')) {
      socketService.removeStudent(studentId);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed bottom-24 right-6 w-80 h-96 bg-white border border-gray-200 rounded-lg shadow-lg z-30 flex flex-col"
      style={{
        position: 'fixed',
        bottom: '96px',
        right: '24px',
        width: '320px',
        height: '384px',
        backgroundColor: 'white',
        border: '1px solid #E5E7EB',
        borderRadius: '8px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '384px'
      }}
    >
      {/* Chat Header */}
      <div 
        className="chat-header"
        style={{
          flexShrink: 0,
          minHeight: '60px'
        }}
      >
        {role === 'teacher' ? (
          <div className="chat-tabs">
            <button
              onClick={() => setActiveTab('chat')}
              className={`chat-tab ${activeTab === 'chat' ? 'chat-tab-active' : 'chat-tab-inactive'}`}
            >
              Chat
            </button>
            <button
              onClick={() => setActiveTab('participants')}
              className={`chat-tab ${activeTab === 'participants' ? 'chat-tab-active' : 'chat-tab-inactive'}`}
            >
              Participants
            </button>
          </div>
        ) : (
          <h3 className="chat-title">Chat</h3>
        )}
        <button
          onClick={() => dispatch(closeChat())}
          className="chat-close-btn"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      {/* Content Area - Scrollable */}
      <div 
        className="flex-1 overflow-y-auto p-4"
        style={{
          flex: 1,
          overflowY: 'auto',
          minHeight: 0,
          maxHeight: 'calc(384px - 120px)' // Total height minus header and input
        }}
      >
        {activeTab === 'chat' ? (
          <div className="space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-bubble ${
                  message.senderId === socketService.getSocket()?.id ? 'sent' : 'received'
                }`}
              >
                <div className="text-xs opacity-75 mb-1">
                  {message.senderName} ({message.role})
                </div>
                <div>{message.message}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <div className="participants-section">
            {/* Column Headers */}
            <div className="participants-header">
              <div className="participants-header-name">Name</div>
              <div className="participants-header-action">Action</div>
            </div>
            
            {/* Participants List */}
            <div className="participants-list">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="participant-row"
                >
                  <div className="participant-name">
                    {student.name}
                  </div>
                  <button
                    onClick={() => handleKickStudent(student.id)}
                    className="participant-kick-btn"
                  >
                    Kick out
                  </button>
                </div>
              ))}
              {students.length === 0 && (
                <div className="participants-empty">
                  No participants connected
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Message Input - Fixed at Bottom (only for chat tab) */}
      {activeTab === 'chat' && (
        <div 
          className="p-4 border-t border-gray-200"
          style={{
            flexShrink: 0,
            minHeight: '60px'
          }}
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="input flex-1"
              style={{
                flex: 1,
                padding: '8px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                outline: 'none'
              }}
            />
            <button
              onClick={handleSendMessage}
              className="btn btn-primary btn-small"
              style={{
                padding: '8px 16px',
                backgroundColor: '#7C3AED',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatPopup;
