import PropTypes from 'prop-types';
import AuthorInfo from './AuthorInfo';
import HtmlContent from './HtmlContent';
import VoteButtons from './VoteButtons';

export default function CommentItem({ comment, userId = null, onVote }) {
  return (
    <article className="comment-item">
      <AuthorInfo
        name={comment.owner.name}
        avatar={comment.owner.avatar}
        createdAt={comment.createdAt}
      />
      <HtmlContent html={comment.content} />
      <VoteButtons
        upVotesBy={comment.upVotesBy}
        downVotesBy={comment.downVotesBy}
        userId={userId}
        onVote={onVote}
      />
    </article>
  );
}

CommentItem.propTypes = {
  comment: PropTypes.shape({
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
    owner: PropTypes.shape({
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  userId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};
