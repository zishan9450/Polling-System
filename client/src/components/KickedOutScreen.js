import React from 'react';
import { useNavigate } from 'react-router-dom';

const KickedOutScreen = () => {
  const navigate = useNavigate();

  // const handleTryAgain = () => {
  //   navigate('/');
  // };

  return (
    <div className="kicked-out-container">
      <div className="kicked-out-content">
        {/* Brand Badge */}
        <div className="brand-badge">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Intervue Poll
        </div>

        {/* Main Message */}
        <h1 className="kicked-out-title">
          You've been Kicked out !
        </h1>

        {/* Explanation */}
        <p className="kicked-out-description">
          Looks like the teacher had removed you from the poll system .Please<br />
          Try again sometime.
        </p>
      </div>
    </div>
  );
};

export default KickedOutScreen;
