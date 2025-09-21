import React from 'react';

const StudentResultsScreen = ({ poll, timeRemaining }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalVotes = () => {
    return Object.values(poll.results).reduce((sum, count) => sum + count, 0);
  };

  const getPercentage = (votes) => {
    const total = getTotalVotes();
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Question 1</h2>
        <div className="timer">
          <svg className="timer-icon" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
          </svg>
          {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Results Card */}
      <div className="card mb-6">
        <div className="card-header">
          <h3 className="text-xl font-semibold">{poll.question}</h3>
        </div>
        
        {/* Answer Options with Results */}
        <div className="space-y-4">
          {poll.options.map((option, index) => {
            const votes = poll.results[index] || 0;
            const percentage = getPercentage(votes);
            const isTopAnswer = votes === Math.max(...Object.values(poll.results));
            
            return (
              <div
                key={index}
                className={`option relative ${
                  isTopAnswer ? 'bg-purple-50 border-purple-200' : ''
                }`}
              >
                <div className="option-number">{index + 1}</div>
                <div className="option-text">{option}</div>
                <div className="option-percentage">{percentage}%</div>
                
                {/* Progress Bar */}
                <div 
                  className="option-result"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wait Message */}
      <div className="text-center">
        <p className="text-lg text-gray-600">
          Wait for the teacher to ask a new question..
        </p>
      </div>
    </div>
  );
};

export default StudentResultsScreen;
