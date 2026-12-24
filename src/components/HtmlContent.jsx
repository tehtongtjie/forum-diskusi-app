import PropTypes from 'prop-types';
import { sanitizeHtml } from '../utils/html';

export default function HtmlContent({ html }) {
  // Aman, karena HTML sudah dibersihkan dengan DOMPurify.
  // eslint-disable-next-line react/no-danger
  return <div className="html-content" dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />;
}

HtmlContent.propTypes = {
  html: PropTypes.string.isRequired,
};
