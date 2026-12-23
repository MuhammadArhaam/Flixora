import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoginForm from '../../forms/LoginForm';
import Logo from '../../components/Logo';
import styles from './Login.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function handleSubmit(values) {
    try {
      login(values.email.toLowerCase(), values.password);
      navigate('/browse');
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <Logo />
        <LoginForm onSubmit={handleSubmit} error={error} />
        <p>New to Flixora? <Link to="/signup">Create an account</Link></p>
      </div>
    </main>
  );
}
