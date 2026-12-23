import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './AccountLayout.module.css';

export default function AccountLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate('/');
  }

  return (
    <main className={`container ${styles.page}`}>
      <header className={styles.pageHeading}>
        <p className="eyebrow">YOUR FLIXORA SPACE</p>
        <h1>Account</h1>
        <p>Manage your profile, plan, and preferences.</p>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <p className={styles.menuLabel}>ACCOUNT MENU</p>

          <nav className={styles.menu} aria-label="Account pages">
            <NavLink
              to="profile"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles.navIcon} aria-hidden="true">◉</span>
              Profile
            </NavLink>

            <NavLink
              to="plan"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles.navIcon} aria-hidden="true">✦</span>
              Plan
            </NavLink>

            <NavLink
              to="settings"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles.navIcon} aria-hidden="true">⚙</span>
              Settings
            </NavLink>

            <div className={styles.menuDivider} />

            <button className={styles.signOut} type="button" onClick={signOut}>
              <span aria-hidden="true">↪</span>
              Sign out
            </button>
          </nav>

          <p className={styles.sidebarNote}>
            Your movie night, your way.
          </p>
        </aside>

        <section className={styles.content}>
          <Outlet />
        </section>
      </div>
    </main>
  );
}