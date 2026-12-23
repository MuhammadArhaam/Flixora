import MovieCard from '../MovieCard';
import styles from './MovieRow.module.css';
export default function MovieRow({ title, movies = [] }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {movies.length ? (
        <div className={styles.row}>
          {movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}
        </div>
      ) : (
        <p className="text-secondary">No movies in this row yet.</p>
      )}
    </section>
  );
}
