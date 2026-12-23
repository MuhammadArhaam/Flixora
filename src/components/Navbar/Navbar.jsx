import { Link, NavLink } from 'react-router-dom';
import Logo from '../Logo';
import useNavbar from './useNavbar.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { session, scrolled } = useNavbar();

  function getLinkClass({ isActive }) {
    return `nav-link ${styles.link} ${isActive ? styles.active : ''}`;
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={`navbar navbar-expand-lg ${styles.nav}`} aria-label="Main navigation">
        <div className={`container ${styles.container}`}>
          <Logo />

          <button
            className={`navbar-toggler ${styles.toggler}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#flixoraNav"
            aria-controls="flixoraNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className={styles.menuIcon} aria-hidden="true">☰</span>
          </button>

          <div className="collapse navbar-collapse" id="flixoraNav">
            <div className={`navbar-nav ${styles.primaryLinks}`}>
              {session && (
                <>
                  <NavLink className={getLinkClass} to="/browse">Browse</NavLink>
                  <NavLink className={getLinkClass} to="/my-list">My List</NavLink>
                  <NavLink className={getLinkClass} to="/search">Search</NavLink>
                </>
              )}
            </div>

            <div className={`navbar-nav align-items-lg-center ${styles.accountLinks}`}>
              {session ? (
                <NavLink
                  className={`${getLinkClass({ isActive: false })} ${styles.accountLink}`}
                  to="/account/profile"
                  aria-label="Open your account"
                  title="Your account"
                >
                  <span className={styles.avatar} aria-hidden="true">
                    {session.email.slice(0, 1).toUpperCase()}
                  </span>
                </NavLink>
              ) : (
                <>
                  <Link className={styles.signIn} to="/login">Sign in</Link>
                  <Link className={styles.joinButton} to="/signup">
                    Join Flixora <span aria-hidden="true">→</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}