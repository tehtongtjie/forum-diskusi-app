import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LeaderboardItem from '../components/LeaderboardItem';
import Loading from '../components/Loading';
import { fetchLeaderboard } from '../states/leaderboardSlice';

export default function LeaderboardPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.leaderboard);

  useEffect(() => {
    dispatch(fetchLeaderboard());
  }, [dispatch]);

  return (
    <section>
      <h1>Pengguna paling aktif</h1>
      {status === 'loading' && <Loading />}
      {status === 'failed' && (
        <p className="message error" role="alert">{`Gagal memuat peringkat: ${error}`}</p>
      )}
      <ol className="leaderboard">
        {items.map(({ user, score }, index) => (
          <LeaderboardItem key={user.id} rank={index + 1} user={user} score={score} />
        ))}
      </ol>
    </section>
  );
}
