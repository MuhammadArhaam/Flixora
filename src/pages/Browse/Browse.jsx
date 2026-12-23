import { Link } from 'react-router-dom';
import MovieRow from '../../components/MovieRow';
import MovieGrid from '../../components/MovieGrid';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import useBrowse from './useBrowse.js';
import styles from './Browse.module.css';

export default function Browse() {
  const {
    movies,
    loading,
    error,
    fallback,
    genre,
    setGenre,
    genres,
    filteredMovies,
    rows
  } = useBrowse();

  if (loading) return <Loader />;

  if (error) {
    return (
      <main className={`container py-5 ${styles.errorPage}`}>
        <ErrorMessage message={error} />
      </main>
    );
  }

  return (
    <main className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={`eyebrow ${styles.eyebrow}`}>YOUR FLIXORA COLLECTION</p>
          <h1>Something good is always on.</h1>
          <p className={styles.heroDescription}>
            Find a story for tonight, explore a new genre, and save the films
            you want to watch later.
          </p>
          <Link className={`btn btn-primary ${styles.searchButton}`} to="/search">
            Find a movie <span aria-hidden="true">→</span>
          </Link>
        </div>

        <aside className={styles.heroCard} aria-label="Collection details">
          <span className={styles.heroCardIcon} aria-hidden="true">✦</span>
          <p className={styles.heroCardLabel}>READY WHEN YOU ARE</p>
          <strong className={styles.movieCount}>{movies.length}</strong>
          <p className={styles.heroCardText}>movies to explore</p>
          <span className={styles.heroCardLine} />
          <p className={styles.heroCardNote}>Your next favorite could be here.</p>
        </aside>
      </section>

      {fallback && (
        <p className={styles.catalogueNote}>
          <span aria-hidden="true">✦</span>
          Showing the sample movie collection. Add a TMDB key for live listings.
        </p>
      )}

      <section className={styles.discovery} aria-labelledby="genre-title">
        <div className={styles.discoveryHeading}>
          <div>
            <p className="eyebrow">PICK A MOOD</p>
            <h2 id="genre-title">Browse by genre</h2>
          </div>
          <p>Choose a category to find your next watch.</p>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter movies by genre">
          {genres.map((name) => {
            const isActive = genre === name;

            return (
              <button
                key={name}
                type="button"
                className={`${styles.filterButton} ${
                  isActive ? styles.filterActive : ''
                }`}
                onClick={() => setGenre(name)}
                aria-pressed={isActive}
              >
                {name === 'All' && (
                  <span className={styles.filterSparkle} aria-hidden="true">✦</span>
                )}
                {name}
              </button>
            );
          })}
        </div>
      </section>

      {genre === 'All' ? (
        <div className={styles.movieRows}>
          {rows.map(([title, rowMovies]) => (
            <MovieRow key={title} title={title} movies={rowMovies.slice(0, 10)} />
          ))}
        </div>
      ) : (
        <section className={styles.results} aria-live="polite">
          <div className={styles.resultsHeading}>
            <div>
              <p className="eyebrow">YOUR SELECTION</p>
              <h2>{genre} movies</h2>
            </div>
            <span className={styles.resultCount}>
              {filteredMovies.length} {filteredMovies.length === 1 ? 'film' : 'films'}
            </span>
          </div>

          {filteredMovies.length ? (
            <MovieGrid movies={filteredMovies} />
          ) : (
            <div className={styles.emptyState}>
              <span aria-hidden="true">✦</span>
              <h3>No movies in this genre yet</h3>
              <p>Try another category to keep exploring.</p>
            </div>
          )}
        </section>
      )}
    </main>
  );
}