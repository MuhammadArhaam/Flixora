import useLocalStorage from '../../hooks/useLocalStorage.js';
import styles from './Settings.module.css';

export default function Settings() {
  const [settings, setSettings] = useLocalStorage('flixora_settings', {
    autoplay: true,
    emails: false,
    plan: 'standard'
  });

  function update(key, value) {
    setSettings({ ...settings, [key]: value });
  }

  return (
    <section className={styles.panel}>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">MAKE IT YOURS</p>
          <h2>Settings</h2>
          <p>Choose how Flixora behaves for you.</p>
        </div>
        <span className={styles.settingsIcon} aria-hidden="true">⚙</span>
      </header>

      <div className={styles.preferenceList}>
        <div className={styles.preference}>
          <div className={styles.preferenceIcon} aria-hidden="true">▶</div>
          <div className={styles.preferenceText}>
            <h3>Autoplay previews</h3>
            <p>Play movie previews automatically when available.</p>
          </div>
          <label className={`form-check form-switch ${styles.switch}`}>
            <span className="visually-hidden">Autoplay previews</span>
            <input
              className="form-check-input"
              type="checkbox"
              checked={Boolean(settings.autoplay)}
              onChange={(event) => update('autoplay', event.target.checked)}
            />
          </label>
        </div>

        <div className={styles.preference}>
          <div className={styles.preferenceIcon} aria-hidden="true">@</div>
          <div className={styles.preferenceText}>
            <h3>Email updates</h3>
            <p>Receive occasional news and updates about Flixora.</p>
          </div>
          <label className={`form-check form-switch ${styles.switch}`}>
            <span className="visually-hidden">Email updates</span>
            <input
              className="form-check-input"
              type="checkbox"
              checked={Boolean(settings.emails)}
              onChange={(event) => update('emails', event.target.checked)}
            />
          </label>
        </div>
      </div>

      <p className={styles.note}>
        Your preferences are saved in this browser.
      </p>
    </section>
  );
}