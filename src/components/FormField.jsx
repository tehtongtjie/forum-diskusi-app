import PropTypes from 'prop-types';

export default function FormField({
  id, label, type = 'text', value, onChange, autoComplete = 'off', minLength = undefined,
}) {
  return (
    <label className="field" htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        minLength={minLength}
        required
      />
    </label>
  );
}

FormField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  autoComplete: PropTypes.string,
  minLength: PropTypes.number,
};
