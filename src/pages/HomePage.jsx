import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import Loading from '../components/Loading';
import ThreadItem from '../components/ThreadItem';
import { fetchThreads, setCategory } from '../states/threadsSlice';
import { toggleThreadVote } from '../states/voteSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const {
    items, status, error, selectedCategory,
  } = useSelector((state) => state.threads);

  const categories = [...new Set(items.map((thread) => thread.category.toLowerCase()))].sort();
  const visibleThreads = selectedCategory
    ? items.filter((thread) => thread.category.toLowerCase() === selectedCategory)
    : items;

  useEffect(() => {
    dispatch(fetchThreads());
  }, [dispatch]);

  const handleVote = (thread, direction) => {
    if (user) dispatch(toggleThreadVote(thread, direction));
    else navigate('/login');
  };

  return (
    <section>
      <div className="page-title">
        <h1>Diskusi terbaru</h1>
        <Link to="/threads/new" className="button">Buat diskusi</Link>
      </div>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={(category) => dispatch(setCategory(category))}
      />
      {status === 'loading' && <Loading />}
      {status === 'failed' && (
        <p className="message error" role="alert">{`Gagal memuat diskusi: ${error}`}</p>
      )}
      {status === 'success' && visibleThreads.length === 0 && <p>Belum ada diskusi di sini.</p>}
      {visibleThreads.map((thread) => (
        <ThreadItem
          key={thread.id}
          thread={thread}
          userId={user?.id}
          onVote={(direction) => handleVote(thread, direction)}
        />
      ))}
    </section>
  );
}
