import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { setRole } from '../store/slices/authSlice';
import socketService from '../services/socketService';

const NameInput = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'student';
  const [name, setName] = useState('');

  const handleContinue = () => {
    if (!name.trim()) {
      alert('Please enter your name');
      return;
    }

    // Select role through socket
    socketService.selectRole(role, name.trim());
    
    // Set role in Redux store
    dispatch(setRole({ role, name: name.trim() }));
    
    // Navigate to appropriate dashboard
    navigate(`/${role}`);
  };

  const getDescription = () => {
    if (role === 'student') {
      return (
        <>
          If you're a student, you'll be able to <strong>submit your answers</strong>,<br />
          participate in live polls, and see how your responses compare with your classmates.
        </>
      );
    } else {
      return (
        <>
          You'll have the ability to create and manage polls,<br />
          ask questions, and monitor your students' responses in real-time.
        </>
      );
    }
  };

  return (
    <div className="name-input-container">
      <div className="name-input-content">
        {/* Brand Badge */}
        <div className="brand-badge mb-4">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </svg>
          Intervue Poll
        </div>

        {/* Main Title */}
        <h1 className="name-input-title text-center mb-4">
          Let's <span className="title-highlight">Get Started</span>
        </h1>

        {/* Description */}
        <p className="name-input-description text-center mb-12 max-w-2xl">
          {getDescription()}
        </p>

        {/* Name Input */}
        <div className="name-input-field mb-8">
          <label className="name-input-label">
            Enter your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rahul Bajaj"
            className="name-input"
            maxLength={50}
          />
        </div>

        {/* Continue Button */}
        <button 
          onClick={handleContinue}
          className="continue-button"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default NameInput;
