import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPoll: null,
  students: [],
  pollHistory: [],
  hasAnswered: false,
  currentAnswer: null,
  timeRemaining: 0,
  canAskNewQuestion: false,
  kickedOut: false,
};

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    setCurrentPoll: (state, action) => {
      const newPoll = action.payload;
      const isNewPoll = !state.currentPoll || state.currentPoll.id !== newPoll.id;
      
      state.currentPoll = newPoll;
      if (newPoll) {
        const elapsed = (Date.now() - newPoll.startTime) / 1000;
        state.timeRemaining = Math.max(0, newPoll.timeLimit - elapsed);
        
        // Only reset student answer state for completely new polls, not updates
        if (isNewPoll && newPoll.isActive) {
          state.hasAnswered = false;
          state.currentAnswer = null;
        }
      }
    },
    setStudents: (state, action) => {
      state.students = action.payload;
    },
    setPollHistory: (state, action) => {
      state.pollHistory = action.payload;
    },
    setHasAnswered: (state, action) => {
      state.hasAnswered = action.payload;
    },
    setCurrentAnswer: (state, action) => {
      state.currentAnswer = action.payload;
    },
    updateTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload;
    },
    setCanAskNewQuestion: (state, action) => {
      state.canAskNewQuestion = action.payload;
    },
    setKickedOut: (state, action) => {
      state.kickedOut = action.payload;
    },
    resetPoll: (state) => {
      state.currentPoll = null;
      state.hasAnswered = false;
      state.currentAnswer = null;
      state.timeRemaining = 0;
    },
  },
});

export const {
  setCurrentPoll,
  setStudents,
  setPollHistory,
  setHasAnswered,
  setCurrentAnswer,
  updateTimeRemaining,
  setCanAskNewQuestion,
  setKickedOut,
  resetPoll,
} = pollSlice.actions;

export default pollSlice.reducer;
