import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('student');

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    // Navigate to name input page with selected role
    navigate(`/name-input?role=${selectedRole}`);
  };

  return (
    <div className="role-selection-container">
      <div className="role-selection-content">
        {/* Brand Badge */}
        <div className="brand-badge mb-4">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </svg>
          Intervue Poll
        </div>

        {/* Main Title */}
        <h1 className="main-title text-center mb-4">
          Welcome to the <span className="title-highlight">Live Polling System</span>
        </h1>

        {/* Subtitle */}
        <p className="subtitle text-center mb-12 max-w-2xl">
          Please select the role that best describes you to begin using the live polling system.
        </p>

        {/* Role Selection Cards */}
        <div className="role-cards-container">
          {/* Student Card */}
          <div 
            className={`role-card cursor-pointer transition-all duration-300 ${
              selectedRole === 'student' 
                ? 'student-card-selected' 
                : 'student-card-unselected'
            }`}
            onClick={() => handleRoleSelect('student')}
          >
            <h3 className="role-card-title">I'm a Student</h3>
            <p className="role-card-description">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry
            </p>
          </div>

          {/* Teacher Card */}
          <div 
            className={`role-card cursor-pointer transition-all duration-300 ${
              selectedRole === 'teacher' 
                ? 'teacher-card-selected' 
                : 'teacher-card-unselected'
            }`}
            onClick={() => handleRoleSelect('teacher')}
          >
            <h3 className="role-card-title">I'm a Teacher</h3>
            <p className="role-card-description">
              Submit answers and view live poll results in real-time.
            </p>
          </div>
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

export default RoleSelection;
