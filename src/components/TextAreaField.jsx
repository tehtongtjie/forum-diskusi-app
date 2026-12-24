import PropTypes from 'prop-types';

export default function TextAreaField({
  id, label, value, onChange, rows = 4,
}) {
  return (
    <label className="field" htmlFor={id}>
      {label}
      <textarea id={id} value={value} onChange={onChange} rows={rows} required />
    </label>
  );
}

TextAreaField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  rows: PropTypes.number,
};
