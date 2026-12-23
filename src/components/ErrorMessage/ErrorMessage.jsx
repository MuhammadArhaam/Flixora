import styles from './ErrorMessage.module.css';
export default function ErrorMessage({ message = 'Something went wrong.' }) {
  return (
    <div className={`alert alert-warning ${styles.error}`} role="alert">
      {message}
    </div>
  );
}
