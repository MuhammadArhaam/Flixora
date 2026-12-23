import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className="eyebrow">404 · SCENE NOT FOUND</p>
      <h1>This story took a wrong turn.</h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link className="btn btn-primary" to="/">Return to Flixora</Link>
    </main>
  );
}
