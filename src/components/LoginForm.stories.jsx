import LoginForm from './LoginForm';

export default {
  title: 'Components/LoginForm',
  component: LoginForm,
  argTypes: { onSubmit: { action: 'form dikirim' } },
};

export const Siap = {
  args: { isSubmitting: false },
};

export const SedangMemproses = {
  args: { isSubmitting: true },
};
