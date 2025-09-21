import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import socketService from './services/socketService';
import { setRole, setSocketId } from './store/slices/authSlice';
import { 
  setCurrentPoll, 
  setStudents, 
  setPollHistory,
  setCanAskNewQuestion,
  setKickedOut,
  updateTimeRemaining 
} from './store/slices/pollSlice';
import { addMessage } from './store/slices/chatSlice';

// Components
import RoleSelection from './components/RoleSelection';
import NameInput from './components/NameInput';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import KickedOutScreen from './components/KickedOutScreen';
import ErrorBoundary from './components/ErrorBoundary';
import ConnectionStatus from './components/ConnectionStatus';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, role } = useSelector((state) => state.auth);
  const { currentPoll } = useSelector((state) => state.poll);

  useEffect(() => {
    const socket = socketService.connect();
    
    socket.on('connect', () => {
      dispatch(setSocketId(socket.id));
    });

    socket.on('role-selected', (data) => {
      dispatch(setRole(data));
    });

    socket.on('poll-created', (poll) => {
      dispatch(setCurrentPoll(poll));
    });

    socket.on('poll-update', (poll) => {
      dispatch(setCurrentPoll(poll));
    });

    socket.on('poll-ended', (poll) => {
      dispatch(setCurrentPoll(poll));
    });

    socket.on('students-update', (students) => {
      dispatch(setStudents(students));
    });

    socket.on('can-ask-new-question', (canAsk) => {
      dispatch(setCanAskNewQuestion(canAsk));
    });

    socket.on('kicked-out', () => {
      dispatch(setKickedOut(true));
    });

    socket.on('new-message', (message) => {
      dispatch(addMessage(message));
    });

    socket.on('poll-history', (history) => {
      dispatch(setPollHistory(history));
    });

    return () => {
      socketService.removeAllListeners();
      socketService.disconnect();
    };
  }, [dispatch]);

  // Timer effect for poll countdown
  useEffect(() => {
    let interval;
    if (currentPoll && currentPoll.isActive) {
      // Initial timer calculation
      const elapsed = (Date.now() - currentPoll.startTime) / 1000;
      const remaining = Math.max(0, currentPoll.timeLimit - elapsed);
      dispatch(updateTimeRemaining(remaining));
      
      // Set up interval for countdown
      interval = setInterval(() => {
        const elapsed = (Date.now() - currentPoll.startTime) / 1000;
        const remaining = Math.max(0, currentPoll.timeLimit - elapsed);
        dispatch(updateTimeRemaining(remaining));
        
        if (remaining <= 0) {
          clearInterval(interval);
        }
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentPoll, dispatch]);

  return (
    <ErrorBoundary>
      <div className="App">
        <ConnectionStatus />
        <Routes>
        <Route 
          path="/" 
          element={
            isAuthenticated ? (
              <Navigate to={`/${role}`} replace />
            ) : (
              <RoleSelection />
            )
          } 
        />
        <Route 
          path="/name-input" 
          element={
            isAuthenticated ? (
              <Navigate to={`/${role}`} replace />
            ) : (
              <NameInput />
            )
          } 
        />
        <Route 
          path="/teacher" 
          element={
            isAuthenticated && role === 'teacher' ? (
              <TeacherDashboard />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route 
          path="/student" 
          element={
            isAuthenticated && role === 'student' ? (
              <StudentDashboard />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        <Route path="/kicked-out" element={<KickedOutScreen />} />
      </Routes>
      </div>
    </ErrorBoundary>
  );
}

export default App;
