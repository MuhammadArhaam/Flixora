import { PLANS } from '../../constants/plans.js';
import styles from './PricingTable.module.css';

export default function PricingTable({ selected, onSelect }) {
  return (
    <div className={styles.grid}>
      {PLANS.map((plan) => {
        const isSelected = selected === plan.id;

        return (
          <article
            className={`${styles.card} ${isSelected ? styles.selected : ''}`}
            key={plan.id}
          >
            <div className={styles.cardTop}>
              <span className={styles.planLabel}>
                {plan.id === 'premium' ? 'MAXIMUM' : plan.id.toUpperCase()}
              </span>
              {isSelected && <span className={styles.current}>CURRENT</span>}
            </div>

            <h3>{plan.name}</h3>

            <p className={styles.price}>
              ${plan.price}
              <small> / month</small>
            </p>

            <ul className={styles.features}>
              <li>{plan.quality} quality</li>
              <li>{plan.screens} screen{plan.screens > 1 ? 's' : ''}</li>
            </ul>

            {onSelect && (
              <button
                className={`btn ${isSelected ? 'btn-primary' : 'btn-outline-light'} ${styles.button}`}
                type="button"
                onClick={() => onSelect(plan.id)}
                aria-pressed={isSelected}
              >
                {isSelected ? 'Selected' : 'Choose plan'}
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}