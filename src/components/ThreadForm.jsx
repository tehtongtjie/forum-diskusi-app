import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import { textToHtml } from '../utils/html';
import FormField from './FormField';
import TextAreaField from './TextAreaField';

export default function ThreadForm({ onSubmit, isSubmitting }) {
  const [title, onTitleChange] = useInput();
  const [category, onCategoryChange] = useInput();
  const [body, onBodyChange] = useInput();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      title: title.trim(),
      category: category.trim().toLowerCase(),
      body: textToHtml(body),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <FormField id="title" label="Judul" value={title} onChange={onTitleChange} />
      <FormField id="category" label="Kategori (contoh: react)" value={category} onChange={onCategoryChange} />
      <TextAreaField id="body" label="Isi diskusi" value={body} onChange={onBodyChange} rows={8} />
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? 'Mengirim...' : 'Buat diskusi'}
      </button>
    </form>
  );
}

ThreadForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
};
