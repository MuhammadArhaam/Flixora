import styles from './Loader.module.css';
export default function Loader({ label = 'Loading movies…' }) {
  return (
    <div className={styles.loader} role="status">
      <span className="spinner-border text-warning" />
      <span>{label}</span>
    </div>
  );
}
