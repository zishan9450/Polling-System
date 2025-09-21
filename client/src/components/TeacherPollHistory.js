import React from 'react';
import { useSelector } from 'react-redux';

const TeacherPollHistory = ({ onBack }) => {
  const { pollHistory } = useSelector((state) => state.poll);

  const getTotalVotes = (results) => {
    return Object.values(results).reduce((sum, count) => sum + count, 0);
  };

  const getPercentage = (votes, total) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">View Poll History</h1>
        <button
          onClick={onBack}
          className="btn btn-secondary"
        >
          Back to Poll
        </button>
      </div>

      {/* Poll History */}
      <div className="space-y-8">
        {pollHistory.map((poll, pollIndex) => {
          const totalVotes = getTotalVotes(poll.results);
          
          return (
            <div key={poll.id} className="card">
              <h2 className="text-xl font-bold mb-4">Question {pollIndex + 1}</h2>
              
              {/* Question */}
              <div className="card-header mb-4">
                <h3 className="text-lg font-semibold">{poll.question}</h3>
              </div>
              
              {/* Results */}
              <div className="space-y-3">
                {poll.options.map((option, index) => {
                  const votes = poll.results[index] || 0;
                  const percentage = getPercentage(votes, totalVotes);
                  
                  return (
                    <div key={index} className="option relative">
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
          );
        })}
        
        {pollHistory.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">No poll history available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherPollHistory;
