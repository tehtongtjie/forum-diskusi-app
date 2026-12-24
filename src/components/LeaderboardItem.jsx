import PropTypes from 'prop-types';

export default function LeaderboardItem({ rank, user, score }) {
  return (
    <li className="leaderboard-item">
      <span className="rank">{rank}</span>
      <img src={user.avatar} alt="" width="40" height="40" />
      <strong>{user.name}</strong>
      <span className="score">{`${score} poin`}</span>
    </li>
  );
}

LeaderboardItem.propTypes = {
  rank: PropTypes.number.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  score: PropTypes.number.isRequired,
};
