import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SignupForm from '../../forms/SignupForm';
import Logo from '../../components/Logo';
import styles from './Signup.module.css';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function handleSubmit(values) {
    try {
      signup(values.email.toLowerCase(), values.password);
      navigate('/profile/new');
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <section className={styles.story}>
          <div className={styles.brand}>
            <Logo />
          </div>

          <div className={styles.storyCopy}>
            <p className={`eyebrow ${styles.eyebrow}`}>YOUR MOVIE NIGHT STARTS HERE</p>
            <h2>A world of stories is waiting.</h2>
            <p>
              Find memorable movies, save the ones you love, and make your next
              movie night yours.
            </p>
          </div>

          <div className={styles.storyFoot}>
            <span className={styles.storyLine} />
            <span>DISCOVER · SAVE · ENJOY</span>
          </div>
        </section>

        <section className={styles.formSide}>
          <div className={styles.formWrap}>
            <SignupForm onSubmit={handleSubmit} error={error} />

            <p className={styles.signIn}>
              Already registered? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}