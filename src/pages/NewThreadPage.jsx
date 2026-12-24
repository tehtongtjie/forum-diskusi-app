import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import ThreadForm from '../components/ThreadForm';
import { addThread, clearCreateError } from '../states/threadsSlice';

export default function NewThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isChecking } = useSelector((state) => state.auth);
  const { isCreating, createError } = useSelector((state) => state.threads);

  useEffect(() => {
    dispatch(clearCreateError());
  }, [dispatch]);

  const handleSubmit = async (data) => {
    const result = await dispatch(addThread(data));

    if (addThread.fulfilled.match(result)) {
      navigate(`/threads/${result.payload.id}`);
    }
  };

  if (isChecking) return <Loading />;
  if (!user) return <Navigate to="/login" replace state={{ from: '/threads/new' }} />;

  return (
    <section>
      <h1>Buat diskusi baru</h1>
      {createError && <p className="message error" role="alert">{createError}</p>}
      <ThreadForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </section>
  );
}
