import React, { useState } from 'react';
import socketService from '../services/socketService';
import TeacherPollHistory from './TeacherPollHistory';

const TeacherPollView = ({ poll }) => {
  const [showNewQuestionForm, setShowNewQuestionForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [timeLimit, setTimeLimit] = useState(60);
  const [correctAnswers, setCorrectAnswers] = useState({});

  const handleAddOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
      
      // Update correct answers
      const newCorrectAnswers = {};
      Object.keys(correctAnswers).forEach(key => {
        const keyIndex = parseInt(key);
        if (keyIndex < index) {
          newCorrectAnswers[keyIndex] = correctAnswers[keyIndex];
        } else if (keyIndex > index) {
          newCorrectAnswers[keyIndex - 1] = correctAnswers[keyIndex];
        }
      });
      setCorrectAnswers(newCorrectAnswers);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleCorrectAnswerChange = (index, isCorrect) => {
    setCorrectAnswers({
      ...correctAnswers,
      [index]: isCorrect
    });
  };

  const getTotalVotes = () => {
    return Object.values(poll.results).reduce((sum, count) => sum + count, 0);
  };

  const getPercentage = (votes) => {
    const total = getTotalVotes();
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  const handleAskNewQuestion = () => {
    setShowNewQuestionForm(true);
  };

  const handleSubmitNewQuestion = () => {
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    const validOptions = options.filter(option => option.trim());
    if (validOptions.length < 2) {
      alert('Please enter at least 2 options');
      return;
    }

    const pollData = {
      question: question.trim(),
      options: validOptions,
      timeLimit,
      correctAnswer: Object.keys(correctAnswers).find(key => correctAnswers[key])
    };

    socketService.createPoll(pollData);
    
    // Reset form and hide form
    setQuestion('');
    setOptions(['', '']);
    setCorrectAnswers({});
    setShowNewQuestionForm(false);
  };

  const handleCancelNewQuestion = () => {
    setShowNewQuestionForm(false);
    setQuestion('');
    setOptions(['', '']);
    setCorrectAnswers({});
  };

  const handleViewHistory = () => {
    setShowHistory(true);
    socketService.getPollHistory();
  };

  const handleBackToPoll = () => {
    setShowHistory(false);
  };

  if (showHistory) {
    return <TeacherPollHistory onBack={handleBackToPoll} />;
  }

  if (showNewQuestionForm) {
    return (
      <div className="teacher-create-poll-container">
        {/* Top Header */}
        <div className="teacher-top-header">
          <div className="welcome-text">
            Welcome, {localStorage.getItem('name') || 'Teacher'}
          </div>
          <button 
            className="view-poll-history-btn"
            onClick={handleViewHistory}
          >
            <div className="eye-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
            </div>
            <span className="poll-history-text">View Poll history</span>
          </button>
        </div>

        {/* Brand Badge */}
        <div className="teacher-brand-badge">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </svg>
          Intervue Poll
        </div>

        {/* Header */}
        <div className="teacher-header-frame">
          <h1 className="teacher-title">
            Let's <span className="title-highlight">Get Started</span>
          </h1>
          <p className="teacher-description">
            you'll have the ability to create and manage polls, ask questions, and monitor your students' responses in real-time.
          </p>
        </div>

        {/* Question Section */}
        <div className="teacher-question-frame">
          <div className="teacher-question-header">
            <h2 className="teacher-section-title">Enter your question</h2>
            <div className="teacher-time-container">
              <label className="teacher-time-label">Time Limit:</label>
              <select
                value={timeLimit}
                onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                className="teacher-time-select"
              >
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={90}>90 seconds</option>
                <option value={120}>120 seconds</option>
              </select>
            </div>
          </div>
          
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Rahul Bajaj"
            className="teacher-question-input"
            maxLength={100}
          />
          <div className="teacher-char-count">
            {question.length}/100
          </div>
        </div>

        {/* Options Section */}
        <div className="teacher-options-frame">
          <div className="teacher-options-header">
            <h2 className="teacher-section-title">Edit Options</h2>
            <h3 className="teacher-section-title">Is it Correct?</h3>
          </div>
          
          <div className="teacher-options-list">
            {options.map((option, index) => (
              <div key={index} className="teacher-option-row">
                <div className="option-number">{index + 1}</div>
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder="Rahul Bajaj"
                  className="teacher-option-input"
                />
                <div className="teacher-option-controls">
                  <label className="teacher-radio-label">
                    <input
                      type="radio"
                      name={`correct-${index}`}
                      checked={correctAnswers[index] === true}
                      onChange={() => handleCorrectAnswerChange(index, true)}
                      className="teacher-radio"
                    />
                    Yes
                  </label>
                  <label className="teacher-radio-label">
                    <input
                      type="radio"
                      name={`correct-${index}`}
                      checked={correctAnswers[index] === false}
                      onChange={() => handleCorrectAnswerChange(index, false)}
                      className="teacher-radio"
                    />
                    No
                  </label>
                  {options.length > 2 && (
                    <button
                      onClick={() => handleRemoveOption(index)}
                      className="teacher-remove-btn"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {options.length < 6 && (
            <button
              onClick={handleAddOption}
              className="teacher-add-option-btn"
            >
              <svg className="add-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              <span className="add-text">
                Add More option
              </span>
            </button>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="teacher-submit-container">
          <button
            onClick={handleCancelNewQuestion}
            className="cancel-question-btn"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmitNewQuestion}
            className="teacher-ask-button"
          >
            Ask Question
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="welcome-text">
          Welcome, {localStorage.getItem('name') || 'Teacher'}
        </div>
        <button 
          className="view-poll-history-btn"
          onClick={handleViewHistory}
        >
          <div className="eye-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
            </svg>
          </div>
          <span className="poll-history-text">View Poll history</span>
        </button>
      </div>

      {/* Question Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Question</h2>
      </div>

      {/* Poll Card */}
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

      {/* Ask New Question Button */}
      <div className="text-center">
        <button
          onClick={handleAskNewQuestion}
          className="ask-new-question-btn"
        >
          + Ask a new question
        </button>
      </div>
    </div>
  );
};

export default TeacherPollView;
