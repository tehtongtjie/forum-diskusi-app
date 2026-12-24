import PropTypes from 'prop-types';

export default function VoteButtons({
  upVotesBy, downVotesBy, userId = null, onVote,
}) {
  const isUpVoted = upVotesBy.includes(userId);
  const isDownVoted = downVotesBy.includes(userId);

  return (
    <div className="votes">
      <button
        type="button"
        className={isUpVoted ? 'vote-button up active' : 'vote-button up'}
        aria-label={`Suka, ${upVotesBy.length} vote`}
        aria-pressed={isUpVoted}
        onClick={() => onVote(1)}
      >
        <span aria-hidden="true">▲</span>
        {upVotesBy.length}
      </button>
      <button
        type="button"
        className={isDownVoted ? 'vote-button down active' : 'vote-button down'}
        aria-label={`Tidak suka, ${downVotesBy.length} vote`}
        aria-pressed={isDownVoted}
        onClick={() => onVote(-1)}
      >
        <span aria-hidden="true">▼</span>
        {downVotesBy.length}
      </button>
    </div>
  );
}

VoteButtons.propTypes = {
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  userId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};
