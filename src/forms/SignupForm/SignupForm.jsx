import styles from './SignupForm.module.css';
import useSignupForm from './useSignupForm.js';

export default function SignupForm({ onSubmit, error }) {
  const { values, errors, handleChange, handleSubmit } = useSignupForm(onSubmit);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1>Create your account</h1>
      <p className="text-secondary">Start your next movie night.</p>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <label className="form-label mt-2" htmlFor="signup-email">Email address</label>
      <input
        id="signup-email"
        name="email"
        type="email"
        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
        value={values.email}
        onChange={handleChange}
        autoComplete="email"
        required
      />
      {errors.email && <div className="invalid-feedback">{errors.email}</div>}

      <label className="form-label mt-3" htmlFor="signup-password">Password</label>
      <input
        id="signup-password"
        name="password"
        type="password"
        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
        value={values.password}
        onChange={handleChange}
        autoComplete="new-password"
        minLength={6}
        required
      />
      {errors.password && <div className="invalid-feedback">{errors.password}</div>}

      <label className="form-label mt-3" htmlFor="signup-confirm">Confirm password</label>
      <input
        id="signup-confirm"
        name="confirm"
        type="password"
        className={`form-control ${errors.confirm ? 'is-invalid' : ''}`}
        value={values.confirm}
        onChange={handleChange}
        autoComplete="new-password"
        required
      />
      {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}

      <button className="btn btn-primary w-100 mt-4">Create account</button>
    </form>
  );
}
