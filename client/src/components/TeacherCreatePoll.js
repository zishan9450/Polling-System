import React, { useState } from 'react';
import socketService from '../services/socketService';

const TeacherCreatePoll = () => {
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

  const handleSubmit = () => {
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
    
    // Reset form
    setQuestion('');
    setOptions(['', '']);
    setCorrectAnswers({});
  };

  return (
    <div className="teacher-create-poll-container">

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

      {/* Submit Button */}
      <div className="teacher-submit-container">
        <button
          onClick={handleSubmit}
          className="teacher-ask-button"
        >
          Ask Question
        </button>
      </div>
    </div>
  );
};

export default TeacherCreatePoll;
