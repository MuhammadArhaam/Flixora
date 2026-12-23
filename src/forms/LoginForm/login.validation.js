export function validateLogin(values) {
  const errors = {};
  if (!values.email) errors.email = 'Enter your email.';
  if (!values.password) errors.password = 'Enter your password.';
  return errors;
}
