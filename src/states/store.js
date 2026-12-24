import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import leaderboardReducer from './leaderboardSlice';
import threadDetailReducer from './threadDetailSlice';
import threadsReducer from './threadsSlice';
import voteReducer from './voteSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    threads: threadsReducer,
    threadDetail: threadDetailReducer,
    vote: voteReducer,
    leaderboard: leaderboardReducer,
  },
});

export default store;
