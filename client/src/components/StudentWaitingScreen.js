import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const StudentWaitingScreen = () => {
  return (
    <div className="student-waiting-container">
      <div className="student-waiting-content">
        {/* Brand Badge */}
        <div className="brand-badge mb-4">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </svg>
          Intervue Poll
        </div>

        {/* Loading Spinner */}
        <LoadingSpinner size="large" message="Wait for the teacher to ask questions.." />
      </div>
    </div>
  );
};

export default StudentWaitingScreen;
