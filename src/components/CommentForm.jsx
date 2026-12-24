import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import { textToHtml } from '../utils/html';
import TextAreaField from './TextAreaField';

export default function CommentForm({ onSubmit, isSubmitting }) {
  const [content, onContentChange, resetContent] = useInput();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const isSuccess = await onSubmit(textToHtml(content));

    if (isSuccess) resetContent();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <TextAreaField id="comment" label="Tulis komentar" value={content} onChange={onContentChange} />
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? 'Mengirim...' : 'Kirim komentar'}
      </button>
    </form>
  );
}

CommentForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
};
