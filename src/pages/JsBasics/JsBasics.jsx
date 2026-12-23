import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './JsBasics.module.css';

export default function JsBasics() {
  const navigate = useNavigate();
  const [clicks, setClicks] = useState(0);
  const [name, setName] = useState('Flixora');

  const movies = [
    { title: 'The Last Horizon', rating: 8.2 },
    { title: 'Midnight in Kyoto', rating: 7.8 },
    { title: 'Wildwood', rating: 7.9 }
  ];

  const topRated = movies.filter((movie) => movie.rating >= 8);
  const average = (
    movies.reduce((total, movie) => total + movie.rating, 0) / movies.length
  ).toFixed(1);

  useEffect(() => {
    const output = document.querySelector('#dom-output');

    if (output) {
      output.textContent = `${name} has ${clicks} demo clicks`;
      output.classList.toggle('highlight', clicks > 0);
    }
  }, [name, clicks]);

  function goBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  return (
    <main className={`container ${styles.page}`}>
      <button className={styles.backButton} type="button" onClick={goBack}>
        <span aria-hidden="true">←</span>
        Back
      </button>

      <header className={styles.header}>
        <div className={styles.headerIcon} aria-hidden="true">
          JS
        </div>
        <div>
          <p className="eyebrow">COURSE DEMO</p>
          <h1>JavaScript basics</h1>
          <p className={styles.subtitle}>
            Explore JavaScript ideas through a few small movie examples.
          </p>
        </div>
        <span className={styles.movieCount}>
          {movies.length} sample films
        </span>
      </header>

      <div className={styles.demoGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <span className={styles.panelNumber}>01</span>
            <div>
              <p className={styles.panelLabel}>INTERACTION</p>
              <h2>DOM and events</h2>
            </div>
          </div>

          <p className={styles.panelDescription}>
            Change the text and click the button to update the demo.
          </p>

          <label className="form-label" htmlFor="demo-name">
            Change the demo text
          </label>
          <input
            id="demo-name"
            className={`form-control ${styles.nameInput}`}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <button
            className={`btn btn-primary ${styles.clickButton}`}
            type="button"
            onClick={() => setClicks((count) => count + 1)}
          >
            Add a click <span>({clicks})</span>
          </button>

          <p id="dom-output" className={styles.output}>
            Ready
          </p>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <span className={styles.panelNumber}>02</span>
            <div>
              <p className={styles.panelLabel}>MOVIE DATA</p>
              <h2>Array methods</h2>
            </div>
          </div>

          <p className={styles.panelDescription}>
            Filter, map, and reduce a small collection of movie ratings.
          </p>

          <div className={styles.averageCard}>
            <span>Average movie rating</span>
            <strong>{average}<small> / 10</small></strong>
          </div>

          <div className={styles.topRated}>
            <h3>Rated 8 or higher</h3>
            {topRated.length ? (
              <ul>
                {topRated.map((movie) => (
                  <li key={movie.title}>
                    <span>{movie.title}</span>
                    <strong>★ {movie.rating.toFixed(1)}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No movies meet this rating yet.</p>
            )}
          </div>

          <div className={`table-responsive ${styles.tableWrap}`}>
            <table className={`table table-hover ${styles.table}`}>
              <thead>
                <tr>
                  <th scope="col">Movie</th>
                  <th scope="col">Rating</th>
                </tr>
              </thead>
              <tbody>
                {movies.map(({ title, rating }) => (
                  <tr key={title}>
                    <td>{title}</td>
                    <td>{rating.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}