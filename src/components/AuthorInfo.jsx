import PropTypes from 'prop-types';
import { formatTime } from '../utils/format';

export default function AuthorInfo({ name, avatar, createdAt }) {
  return (
    <div className="author">
      <img src={avatar} alt="" width="40" height="40" />
      <div>
        <strong>{name}</strong>
        <time dateTime={createdAt}>{formatTime(createdAt)}</time>
      </div>
    </div>
  );
}

AuthorInfo.propTypes = {
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
};
