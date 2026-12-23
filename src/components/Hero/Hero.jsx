import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export default function Hero({
  title = 'Stories worth staying in for.',
  description = 'Discover memorable movies and make movie night yours.',
  imageUrl,
  action = '/signup',
  actionLabel = 'Start watching'
}) {
  const background = imageUrl
    ? { backgroundImage: `url("${imageUrl}")` }
    : undefined;

  return (
    <section className={styles.hero} style={background}>
      <div className={`container ${styles.content}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>
          YOUR NEXT FAVORITE STORY
        </p>

        <h1>{title}</h1>

        <p className={styles.description}>{description}</p>

        <Link className={`btn btn-primary btn-lg ${styles.action}`} to={action}>
          {actionLabel}
          <span aria-hidden="true"> →</span>
        </Link>

        <p className={styles.note}>Discover a story for your next movie night.</p>
      </div>
    </section>
  );
}