import { Link } from 'react-router-dom';
import useMovieCard from './useMovieCard.js';
import styles from './MovieCard.module.css';
export default function MovieCard({ movie }) {
  const { isSaved, toggleSaved } = useMovieCard(movie);
  const poster = movie.poster_path?.startsWith('/')
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : movie.poster_path;

  return (
    <article className={styles.card}>
      <Link to={`/movie/${movie.id}`} className={styles.poster}>
        <img
          src={poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500'}
          alt={`${movie.title} poster`}
          loading="lazy"
        />
        <span>★ {Number(movie.vote_average || 0).toFixed(1)}</span>
      </Link>
      <div className={styles.info}>
        <Link to={`/movie/${movie.id}`} className={styles.title}>{movie.title}</Link>
        <button
          className={isSaved ? styles.saved : styles.add}
          onClick={toggleSaved}
          aria-label={isSaved ? 'Remove from My List' : 'Add to My List'}
        >
          {isSaved ? '✓' : '+'}
        </button>
      </div>
      <small>{String(movie.release_date || '').slice(0, 4)}</small>
    </article>
  );
}
