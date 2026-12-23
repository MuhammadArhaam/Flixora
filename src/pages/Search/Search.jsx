import { Link } from 'react-router-dom';
import MovieGrid from '../../components/MovieGrid';
import Loader from '../../components/Loader';
import { hasTmdbKey } from '../../api/client.js';
import useSearch from './useSearch.js';
import styles from './Search.module.css';

export default function Search() {
  const { query, setQuery, results, loading } = useSearch();
  const hasQuery = query.trim().length > 0;

  return (
    <main className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <p className="eyebrow">FIND YOUR NEXT FAVORITE</p>
        <h1>What are you in the mood to watch?</h1>
        <p className={styles.description}>
          Search for a movie by title and discover something for your next movie night.
        </p>

        <div className={styles.searchBox}>
          <span className={styles.searchIcon} aria-hidden="true">⌕</span>
          <input
            id="movie-search"
            className={styles.input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try a movie title..."
            aria-label="Search movies by title"
          />
          {query && (
            <button
              className={styles.clearButton}
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>

        {!hasTmdbKey && hasQuery && (
          <p className={styles.catalogueNote}>
            Search is using the included sample catalogue.
          </p>
        )}
      </section>

      {loading ? (
        <div className={styles.loading}>
          <Loader label="Searching movies…" />
        </div>
      ) : hasQuery && results.length > 0 ? (
        <section className={styles.results} aria-live="polite">
          <div className={styles.resultsHeading}>
            <div>
              <p className="eyebrow">SEARCH RESULTS</p>
              <h2>Movies matching “{query.trim()}”</h2>
            </div>
            <span className={styles.resultCount}>
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </span>
          </div>
          <MovieGrid movies={results} />
        </section>
      ) : hasQuery ? (
        <section className={styles.empty} aria-live="polite">
          <span className={styles.emptyIcon} aria-hidden="true">⌕</span>
          <h2>No matching movies found</h2>
          <p>Try a shorter title or check the spelling.</p>
        </section>
      ) : (
        <section className={styles.prompt}>
          <div className={styles.promptIcon} aria-hidden="true">✦</div>
          <div>
            <h2>Start with a title</h2>
            <p>Your movie results will appear here.</p>
          </div>
          <Link to="/browse">Explore the collection <span aria-hidden="true">→</span></Link>
        </section>
      )}
    </main>
  );
}