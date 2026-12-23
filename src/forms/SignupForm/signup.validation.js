export function validateSignup(values) {
  const errors = {};
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);

  if (!validEmail) errors.email = 'Enter a valid email address.';
  if (values.password.length < 6) errors.password = 'Use at least 6 characters.';
  if (values.password !== values.confirm) errors.confirm = 'Passwords do not match.';

  return errors;
}
