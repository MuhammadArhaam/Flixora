import { Link, useParams } from 'react-router-dom';
import { useList } from '../../context/ListContext';
import TrailerPlayer from '../../components/TrailerPlayer';
import CastTable from '../../components/CastTable';
import MovieRow from '../../components/MovieRow';
import Loader from '../../components/Loader';
import useMovieDetail from './useMovieDetail.js';
import styles from './MovieDetail.module.css';

export default function MovieDetail() {
  const { id } = useParams();
  const { loading, detail, movie, similarMovies } = useMovieDetail(id);
  const { has, toggle } = useList();

  if (loading && !movie) return <Loader />;

  if (!movie) {
    return (
      <main className={styles.page}>
        <div className={styles.content}>
          <section className={styles.notFound}>
            <p className="eyebrow">SCENE NOT FOUND</p>
            <h1>We couldn’t find that movie.</h1>
            <Link className="btn btn-primary" to="/browse">
              Back to browse
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const backdrop = movie.backdrop_path?.startsWith('/')
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : movie.backdrop_path;

  const poster = movie.poster_path?.startsWith('/')
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : movie.poster_path;

  const releaseYear = String(movie.release_date || '').slice(0, 4);
  const saved = has(movie.id);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <Link className={styles.backLink} to="/browse">
          <span aria-hidden="true">←</span> Back to browse
        </Link>

        {detail?.fallback && (
          <p className={styles.fallbackNote}>
            <span aria-hidden="true">✦</span>
            TMDB is unavailable, so this page is showing sample movie data.
          </p>
        )}

        <section
          className={styles.hero}
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(20, 19, 25, 0.97) 0%, rgba(20, 19, 25, 0.84) 55%, rgba(20, 19, 25, 0.56) 100%),
              linear-gradient(0deg, rgba(20, 19, 25, 0.58), transparent 70%),
              url("${backdrop || poster || ''}")
            `
          }}
        >
          <div className={styles.heroCopy}>
            <p className={styles.featuredLabel}>
              <span aria-hidden="true">✦</span> FEATURED FILM
            </p>

            <h1>{movie.title}</h1>

            <div className={styles.meta}>
              <span className={styles.rating}>
                <span aria-hidden="true">★</span>
                {Number(movie.vote_average || 0).toFixed(1)}
              </span>

              {releaseYear && <span>{releaseYear}</span>}

              <span>{movie.runtime ? `${movie.runtime} min` : 'Movie'}</span>
            </div>

            {movie.genres?.length > 0 && (
              <div className={styles.genres}>
                {movie.genres.slice(0, 3).map((item) => (
                  <span key={item.id}>{item.name}</span>
                ))}
              </div>
            )}

            <p className={styles.overview}>
              {movie.overview || 'Discover more about this movie and explore similar films.'}
            </p>

            <button
              className={`${styles.listButton} ${
                saved ? styles.savedButton : ''
              }`}
              type="button"
              onClick={() => toggle(movie)}
            >
              <span aria-hidden="true">{saved ? '✓' : '+'}</span>
              {saved ? 'In My List' : 'Add to My List'}
            </button>
          </div>

          {poster && (
            <div className={styles.posterCard}>
              <img src={poster} alt={`${movie.title} poster`} />
            </div>
          )}
        </section>

        {detail?.trailer && (
          <section className={styles.detailSection}>
            <div className={styles.sectionHeading}>
              <div>
                <p className="eyebrow">TAKE A LOOK</p>
                <h2>Official trailer</h2>
              </div>
              <span className={styles.sectionAside}>A preview of the story</span>
            </div>

            <TrailerPlayer
              videoKey={detail.trailer.key}
              title={`${movie.title} trailer`}
            />
          </section>
        )}

        {detail?.cast?.length > 0 && (
          <section className={styles.detailSection}>
            <div className={styles.sectionHeading}>
              <div>
                <p className="eyebrow">THE PEOPLE BEHIND THE STORY</p>
                <h2>Cast</h2>
              </div>
              <span className={styles.sectionAside}>
                {Math.min(detail.cast.length, 12)} featured cast members
              </span>
            </div>

            <CastTable cast={detail.cast} />
          </section>
        )}

        <div className={styles.similarSection}>
          <MovieRow title="Similar movies" movies={similarMovies} />
        </div>
      </div>
    </main>
  );
}