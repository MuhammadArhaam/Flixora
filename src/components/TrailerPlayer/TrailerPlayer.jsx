import styles from './TrailerPlayer.module.css';
export default function TrailerPlayer({ videoKey, title = 'Movie trailer' }) {
  if (!videoKey) return <p className="text-secondary">No trailer is available.</p>;

  return (
    <div className={styles.frame}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoKey}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
