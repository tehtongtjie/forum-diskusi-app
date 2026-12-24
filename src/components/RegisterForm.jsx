import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import FormField from './FormField';

export default function RegisterForm({ onSubmit, isSubmitting }) {
  const [name, onNameChange] = useInput();
  const [email, onEmailChange] = useInput();
  const [password, onPasswordChange] = useInput();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ name, email, password });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <FormField id="name" label="Nama" value={name} onChange={onNameChange} autoComplete="name" />
      <FormField id="email" label="Email" type="email" value={email} onChange={onEmailChange} autoComplete="email" />
      <FormField id="password" label="Password (minimal 6 karakter)" type="password" value={password} onChange={onPasswordChange} autoComplete="new-password" minLength={6} />
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? 'Memproses...' : 'Daftar'}
      </button>
    </form>
  );
}

RegisterForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
};
