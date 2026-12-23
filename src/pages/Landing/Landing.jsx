import { Link } from 'react-router-dom';
import Hero from '../../components/Hero';
import MovieRow from '../../components/MovieRow';
import { PLANS } from '../../constants/plans.js';
import useLanding from './useLanding.js';
import styles from './Landing.module.css';

export default function Landing() {
  const { movies, usingFallback } = useLanding();

  return (
    <main>
      <Hero
        imageUrl="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1800&auto=format&fit=crop"
      />

      <div className="container py-5">
        {usingFallback && (
          <p className="notice">
            Showing sample catalogue. Add a TMDB key in `.env` for live movie data.
          </p>
        )}

        <MovieRow title="Trending this week" movies={movies.slice(0, 8)} />

        <section className={styles.features} aria-labelledby="features-title">
          <div className={styles.featuresIntro}>
            <p className="eyebrow">WHY FLIXORA</p>
            <h2 id="features-title">Make movie night yours.</h2>
            <p>
              Discover films, save favorites, and keep everything in one place.
            </p>
          </div>

          <article className={styles.featureCard}>
            <div className={styles.featureCardTop}>
              <span className={styles.featureNumber}>01</span>
              <span className={styles.featureTag}>DISCOVER</span>
            </div>
            <h3>Find your next story</h3>
            <p>Browse movies and search by title or genre.</p>
          </article>

          <article className={styles.featureCard}>
            <div className={styles.featureCardTop}>
              <span className={styles.featureNumber}>02</span>
              <span className={styles.featureTag}>SAVE FOR LATER</span>
            </div>
            <h3>Keep your list</h3>
            <p>Save films for a future movie night.</p>
          </article>
        </section>

        <section className={styles.media}>
          <div className={styles.videoSection}>
            <div className={styles.videoHeading}>
              <div>
                <p className="eyebrow">WATCH A PREVIEW</p>
                <h2>See Flixora in action</h2>
                <p>Settle in and take a look around.</p>
              </div>

              <span className={styles.previewBadge}>
                <span aria-hidden="true" />
                VIDEO PREVIEW
              </span>
            </div>

            <div className={styles.videoFrame}>
              <video controls preload="none" poster="/images/doomsday.jpg">
                <source
                  src="/media/Avengers_ Doomsday _ In Theaters December 18.mp4"
                  type="video/mp4"
                />
                Add the sample video file to public/media to use this demo.
              </video>
            </div>

            <div className={styles.audioPanel}>
              <div className={styles.audioIcon} aria-hidden="true">♫</div>
              <div className={styles.audioCopy}>
                <strong>Flixora intro</strong>
                <span>A little sound for movie night</span>
              </div>
              <audio controls>
                <source src="/media/intro-audio.mp3" type="audio/mpeg" />
                Add the intro audio file to public/media to use this demo.
              </audio>
            </div>
          </div>

          <section className={styles.plansSection}>
            <div className={styles.plansHeading}>
              <div>
                <p className="eyebrow">FIND YOUR FIT</p>
                <h2>Choose your plan</h2>
              </div>
              <p>Simple options for your next movie night.</p>
            </div>

            <div className={styles.plans}>
              {PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`${styles.planCard} ${
                    plan.id === 'standard' ? styles.featuredPlan : ''
                  }`}
                >
                  {plan.id === 'standard' && (
                    <span className={styles.popularLabel}>Most popular</span>
                  )}

                  <h3>{plan.name}</h3>
                  <p className={styles.planPrice}>
                    ${plan.price}
                    <span> / month</span>
                  </p>
                  <p className={styles.planDetails}>
                    {plan.quality} quality · {plan.screens} screen
                    {plan.screens > 1 ? 's' : ''}
                  </p>

                  <Link
                    className={`btn ${
                      plan.id === 'standard' ? 'btn-primary' : 'btn-outline-light'
                    }`}
                    to="/signup"
                  >
                    Choose plan
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section id="faq" className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.faqHeading}>
            <p className="eyebrow">GOOD TO KNOW</p>
            <h2 id="faq-title">Frequently asked questions</h2>
            <p>Quick answers about what you can do with Flixora.</p>
          </div>

          <div className={styles.faqList}>
            <details className={styles.faqItem}>
              <summary>Is Flixora a streaming service?</summary>
              <p>
                No. Flixora is a frontend course project for discovering movies.
                It does not stream full movies.
              </p>
            </details>

            <details className={styles.faqItem}>
              <summary>Does the app require a TMDB key?</summary>
              <p>
                No. Flixora includes twelve sample movies, so you can explore the
                catalogue without setting up a TMDB key.
              </p>
            </details>
          </div>

          <div className={styles.faqContact}>
            <p>Still curious? Explore the course demo or get in touch.</p>
            <div>
              <a href="mailto:hello@flixora.example">Contact Flixora</a>
              <Link to="/js-basics">JavaScript demo</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}