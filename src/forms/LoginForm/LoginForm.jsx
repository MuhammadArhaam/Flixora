import styles from './LoginForm.module.css';
import useLoginForm from './useLoginForm.js';

export default function LoginForm({ onSubmit, error }) {
  const { values, errors, handleChange, handleSubmit } = useLoginForm(onSubmit);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1>Welcome back</h1>
      <p className="text-secondary">Sign in to continue watching.</p>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <label className="form-label" htmlFor="login-email">Email address</label>
      <input
        id="login-email"
        name="email"
        type="email"
        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
        value={values.email}
        onChange={handleChange}
        autoComplete="email"
        required
      />
      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      <label className="form-label mt-3" htmlFor="login-password">Password</label>
      <input
        id="login-password"
        name="password"
        type="password"
        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
        value={values.password}
        onChange={handleChange}
        autoComplete="current-password"
        required
      />
      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
      <button className="btn btn-primary w-100 mt-4">Sign in</button>
    </form>
  );
}
