import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/RegisterForm';
import { clearAuthError, registerUser } from '../states/authSlice';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isSubmitting, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = async (data) => {
    const result = await dispatch(registerUser(data));

    if (registerUser.fulfilled.match(result)) {
      navigate('/login', { state: { registered: true } });
    }
  };

  if (user) return <Navigate to="/" replace />;

  return (
    <section className="auth-page">
      <h1>Daftar akun</h1>
      {error && <p className="message error" role="alert">{error}</p>}
      <RegisterForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      <p>
        {'Sudah punya akun? '}
        <Link to="/login">Masuk di sini</Link>
      </p>
    </section>
  );
}
