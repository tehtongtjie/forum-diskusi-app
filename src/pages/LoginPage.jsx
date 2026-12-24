import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useLocation } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { clearAuthError, loginUser } from '../states/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user, isSubmitting, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  if (user) return <Navigate to={location.state?.from ?? '/'} replace />;

  return (
    <section className="auth-page">
      <h1>Masuk</h1>
      {location.state?.registered && !error && (
        <p className="message success" role="status">Akun berhasil dibuat. Silakan masuk.</p>
      )}
      {error && <p className="message error" role="alert">{error}</p>}
      <LoginForm onSubmit={(data) => dispatch(loginUser(data))} isSubmitting={isSubmitting} />
      <p>
        {'Belum punya akun? '}
        <Link to="/register">Daftar di sini</Link>
      </p>
    </section>
  );
}
