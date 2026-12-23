import styles from './EmptyState.module.css';
export default function EmptyState({ title, children }) {
  return (
    <section className={styles.empty}>
      <span aria-hidden="true">✦</span>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
