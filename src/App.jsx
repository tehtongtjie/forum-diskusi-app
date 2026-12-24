import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import DetailPage from './pages/DetailPage';
import HomePage from './pages/HomePage';
import LeaderboardPage from './pages/LeaderboardPage';
import LoginPage from './pages/LoginPage';
import NewThreadPage from './pages/NewThreadPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import { checkAuth, logoutUser } from './states/authSlice';
import { clearVoteError } from './states/voteSlice';

export default function App() {
  const dispatch = useDispatch();
  const { user, isChecking } = useSelector((state) => state.auth);
  const voteError = useSelector((state) => state.vote.error);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <>
      <Header user={user} isChecking={isChecking} onLogout={() => dispatch(logoutUser())} />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/threads/new" element={<NewThreadPage />} />
          <Route path="/threads/:id" element={<DetailPage />} />
          <Route path="/leaderboards" element={<LeaderboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {voteError && (
        <div className="toast" role="alert">
          {voteError}
          <button type="button" onClick={() => dispatch(clearVoteError())}>Tutup</button>
        </div>
      )}
    </>
  );
}
