import { useAuth } from '../../context/AuthContext';
import ProfileForm from '../../forms/ProfileForm';
import styles from './Profile.module.css';

export default function Profile() {
  const { profile, setProfile, session } = useAuth();

  return (
    <section className={styles.panel}>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">YOUR DETAILS</p>
          <h2>Profile</h2>
          <p>Make your Flixora profile feel like yours.</p>
        </div>

        <span className={styles.status}>
          <span aria-hidden="true" />
          Account active
        </span>
      </header>

      <div className={styles.emailCard}>
        <span className={styles.emailIcon} aria-hidden="true">@</span>
        <div>
          <span className={styles.emailLabel}>SIGNED IN AS</span>
          <p>{session?.email}</p>
        </div>
      </div>

      <ProfileForm initial={profile || {}} onSave={setProfile} />
    </section>
  );
}