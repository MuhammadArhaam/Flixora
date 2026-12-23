import { useState } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import PricingTable from '../../components/PricingTable';
import styles from './Plan.module.css';

export default function Plan() {
  const [settings, setSettings] = useLocalStorage('flixora_settings', {
    plan: 'standard'
  });
  const [saved, setSaved] = useState(false);

  function selectPlan(plan) {
    setSettings({ ...settings, plan });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <section className={styles.panel}>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">YOUR MEMBERSHIP</p>
          <h2>Choose your plan</h2>
          <p>Pick the option that feels right for your movie nights.</p>
        </div>
        <span className={styles.planIcon} aria-hidden="true">✦</span>
      </header>

      {saved && (
        <div className={styles.savedMessage} role="status">
          <span aria-hidden="true">✓</span>
          Your plan was saved in this browser.
        </div>
      )}

      <PricingTable selected={settings.plan} onSelect={selectPlan} />

      <p className={styles.note}>
        This is a classroom project. Choosing a plan saves your selection in this browser.
      </p>
    </section>
  );
}