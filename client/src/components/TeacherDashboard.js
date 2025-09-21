import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleChat } from '../store/slices/chatSlice';
import socketService from '../services/socketService';
import TeacherCreatePoll from './TeacherCreatePoll';
import TeacherPollView from './TeacherPollView';
import TeacherPollHistory from './TeacherPollHistory';
import ChatPopup from './ChatPopup';
import ParticipantsPanel from './ParticipantsPanel';

const TeacherDashboard = () => {
  const dispatch = useDispatch();
  const { currentPoll, students } = useSelector((state) => state.poll);
  const { isOpen: chatOpen } = useSelector((state) => state.chat);
  
  const [showHistory, setShowHistory] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);

  const handleChatToggle = () => {
    dispatch(toggleChat());
  };

  // const handleViewHistory = () => {
  //   setShowHistory(true);
  //   socketService.getPollHistory();
  // };

  const handleBackToPoll = () => {
    setShowHistory(false);
  };

  // const handleToggleParticipants = () => {
  //   setShowParticipants(!showParticipants);
  // };

  // Determine which screen to show
  const renderScreen = () => {
    if (showHistory) {
      return <TeacherPollHistory onBack={handleBackToPoll} />;
    }

    if (!currentPoll) {
      return <TeacherCreatePoll />;
    }

    return <TeacherPollView poll={currentPoll} />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-end p-4 border-b border-gray-200">
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 relative flex justify-end">
        <div className="w-full max-w-6xl">
          {renderScreen()}
        </div>
        
        {/* Participants Panel */}
        {showParticipants && (
          <ParticipantsPanel 
            students={students}
            onClose={() => setShowParticipants(false)}
          />
        )}
      </div>

      {/* Chat Toggle Button */}
      <button
        onClick={handleChatToggle}
        className="chat-bubble-btn"
      >
        <div className="chat-bubble-icon">
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
          </svg>
        </div>
      </button>

      {/* Chat Popup */}
      {chatOpen && <ChatPopup />}
    </div>
  );
};

export default TeacherDashboard;
