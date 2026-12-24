import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import FormField from './FormField';

export default function LoginForm({ onSubmit, isSubmitting }) {
  const [email, onEmailChange] = useInput();
  const [password, onPasswordChange] = useInput();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <FormField id="email" label="Email" type="email" value={email} onChange={onEmailChange} autoComplete="email" />
      <FormField id="password" label="Password" type="password" value={password} onChange={onPasswordChange} autoComplete="current-password" />
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? 'Memproses...' : 'Masuk'}
      </button>
    </form>
  );
}

LoginForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
};
