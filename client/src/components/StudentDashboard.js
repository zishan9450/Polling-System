import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setHasAnswered, setCurrentAnswer } from '../store/slices/pollSlice';
import { toggleChat } from '../store/slices/chatSlice';
import socketService from '../services/socketService';
import StudentWaitingScreen from './StudentWaitingScreen';
import StudentQuestionScreen from './StudentQuestionScreen';
import StudentResultsScreen from './StudentResultsScreen';
import KickedOutScreen from './KickedOutScreen';
import ChatPopup from './ChatPopup';

const StudentDashboard = () => {
  const dispatch = useDispatch();
  const { name } = useSelector((state) => state.auth);
  const { currentPoll, hasAnswered, timeRemaining, kickedOut } = useSelector((state) => state.poll);
  const { isOpen: chatOpen } = useSelector((state) => state.chat);

  const handleAnswerSubmit = (answerIndex) => {
    if (!hasAnswered && currentPoll && currentPoll.isActive) {
      dispatch(setCurrentAnswer(answerIndex));
      dispatch(setHasAnswered(true));
      // Submit answer through socket
      socketService.submitAnswer(answerIndex);
    }
  };

  const handleChatToggle = () => {
    dispatch(toggleChat());
  };

  // Determine which screen to show
  const renderScreen = () => {
    // Show kicked out screen if student has been kicked out
    if (kickedOut) {
      return <KickedOutScreen />;
    }

    if (!currentPoll) {
      return <StudentWaitingScreen />;
    }

    // Show question screen if poll is active and student hasn't answered
    if (currentPoll.isActive && !hasAnswered) {
      return (
        <StudentQuestionScreen 
          poll={currentPoll}
          timeRemaining={timeRemaining}
          onAnswerSubmit={handleAnswerSubmit}
        />
      );
    }

    // Show results screen if poll is not active or student has answered
    return (
      <StudentResultsScreen 
        poll={currentPoll}
        timeRemaining={timeRemaining}
      />
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - only show if not kicked out */}
      {!kickedOut && (
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="brand-badge">
            <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Intervue Poll
          </div>
          <div className="text-lg font-semibold text-gray-700">
            Welcome, {name}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-4">
        {renderScreen()}
      </div>

      {/* Chat Toggle Button - only show if not kicked out */}
      {!kickedOut && (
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
      )}

      {/* Chat Popup - only show if not kicked out */}
      {!kickedOut && chatOpen && <ChatPopup />}
    </div>
  );
};

export default StudentDashboard;
