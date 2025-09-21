import React, { useState } from 'react';

const StudentQuestionScreen = ({ poll, timeRemaining, onAnswerSubmit }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      onAnswerSubmit(selectedAnswer);
    }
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

      {/* Question Box */}
      <div className="card mb-6">
        <div className="card-header">
          <h3 className="text-xl font-semibold">{poll.question}</h3>
        </div>
      </div>

      {/* Answer Options */}
      <div className="space-y-4 mb-8">
        {poll.options.map((option, index) => (
          <div
            key={index}
            className={`option ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => handleAnswerSelect(index)}
          >
            <div className="option-number">{index + 1}</div>
            <div className="option-text">{option}</div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={selectedAnswer === null}
          className={`btn btn-primary px-8 py-3 ${
            selectedAnswer === null ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default StudentQuestionScreen;
