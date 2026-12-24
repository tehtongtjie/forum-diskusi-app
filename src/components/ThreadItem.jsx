import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { formatTime, getExcerpt } from '../utils/format';
import VoteButtons from './VoteButtons';

export default function ThreadItem({ thread, userId = null, onVote }) {
  return (
    <article className="thread-item">
      <p className="category">{`#${thread.category}`}</p>
      <h2><Link to={`/threads/${thread.id}`}>{thread.title}</Link></h2>
      <p>{getExcerpt(thread.body)}</p>
      <p className="meta">
        {`${thread.owner?.name ?? 'Pengguna'} · ${formatTime(thread.createdAt)} · ${thread.totalComments} komentar`}
      </p>
      <VoteButtons
        upVotesBy={thread.upVotesBy}
        downVotesBy={thread.downVotesBy}
        userId={userId}
        onVote={onVote}
      />
    </article>
  );
}

ThreadItem.propTypes = {
  thread: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    totalComments: PropTypes.number.isRequired,
    upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    owner: PropTypes.shape({ name: PropTypes.string.isRequired }),
  }).isRequired,
  userId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};
