import { Link } from 'react-router-dom';
import styles from './Logo.module.css';
export default function Logo() {
  return (
    <Link className={styles.logo} to="/" aria-label="Flixora home">
      <svg width="27" height="27" viewBox="0 0 27 27" aria-hidden="true">
        <rect x="1" y="1" width="25" height="25" rx="8" fill="#8f7ba6" />
        <path d="M11 7.5 20 13.5 11 19.5z" fill="#e6c76a" />
      </svg>
      <span>Flixora</span>
    </Link>
  );
}
