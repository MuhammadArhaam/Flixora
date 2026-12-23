import { Link } from 'react-router-dom';
import { useList } from '../../context/ListContext';
import MovieGrid from '../../components/MovieGrid';
import styles from './MyList.module.css';

export default function MyList() {
  const { list } = useList();

  return (
    <main className={`container ${styles.page}`}>
      <section className={styles.hero}>
        <div>
          <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
          <h1>My movie list</h1>
          <p className={styles.description}>
            Keep the stories you want to watch close at hand.
          </p>
        </div>

        <div className={styles.countCard} aria-label={`${list.length} saved movies`}>
          <span className={styles.countIcon} aria-hidden="true">✦</span>
          <strong>{list.length}</strong>
          <span>{list.length === 1 ? 'saved film' : 'saved films'}</span>
        </div>
      </section>

      {list.length ? (
        <section className={styles.collection} aria-labelledby="collection-title">
          <div className={styles.collectionHeading}>
            <div>
              <p className="eyebrow">READY FOR LATER</p>
              <h2 id="collection-title">Your saved films</h2>
            </div>
            <Link className={styles.browseLink} to="/browse">
              Find more movies <span aria-hidden="true">→</span>
            </Link>
          </div>

          <MovieGrid movies={list} />
        </section>
      ) : (
        <section className={styles.empty}>
          <div className={styles.emptyIcon} aria-hidden="true">✦</div>
          <p className="eyebrow">YOUR NEXT WATCH STARTS HERE</p>
          <h2>Your list is ready for a favorite.</h2>
          <p>
            Browse the collection and save films you’d like to watch later.
            They’ll be waiting for you here.
          </p>
          <Link className="btn btn-primary" to="/browse">
            Browse movies <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
    </main>
  );
}