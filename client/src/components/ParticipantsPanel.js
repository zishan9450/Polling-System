import React from 'react';
import socketService from '../services/socketService';

const ParticipantsPanel = ({ students, onClose }) => {
  const handleKickStudent = (studentId) => {
    if (window.confirm('Are you sure you want to remove this student?')) {
      socketService.removeStudent(studentId);
    }
  };

  return (
    <div className="fixed top-20 right-6 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-30">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex gap-4">
          <button className="text-gray-500 hover:text-gray-700">Chat</button>
          <button className="text-purple-600 border-b-2 border-purple-600 pb-1">
            Participants
          </button>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      {/* Participants List */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="font-semibold text-gray-600">Name</div>
          <div className="font-semibold text-gray-600">Action</div>
          
          {students.map((student) => (
            <React.Fragment key={student.id}>
              <div className="text-sm">{student.name}</div>
              <div>
                <button
                  onClick={() => handleKickStudent(student.id)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Kick out
                </button>
              </div>
            </React.Fragment>
          ))}
        </div>
        
        {students.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No students connected
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipantsPanel;
