import { Link } from 'react-router-dom';
import Logo from '../Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <section className={styles.brand}>
          <Logo />
          <p>
            Discover films, save your favorites, and make movie night yours.
          </p>
        </section>

        <nav className={styles.linkGroup} aria-label="Explore Flixora">
          <h2>Explore</h2>
          <Link to="/browse">Browse movies</Link>
          <Link to="/search">Search</Link>
          <Link to="/my-list">My List</Link>
        </nav>

        <nav className={styles.linkGroup} aria-label="Your account">
          <h2>Your account</h2>
          <Link to="/account/profile">Profile</Link>
          <Link to="/account/plan">Plan</Link>
          <Link to="/login">Sign in</Link>
        </nav>

        <nav className={styles.linkGroup} aria-label="About Flixora">
          <h2>About</h2>
          <Link to="/js-basics">Course demo</Link>
          <span>Movie discovery project</span>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>Flixora is a movie discovery demo. Full films aren’t streamed here.</p>
        <span>© 2026 Flixora · Stories worth watching</span>
      </div>
    </footer>
  );
}