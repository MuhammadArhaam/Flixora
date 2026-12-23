import styles from './ProfileForm.module.css';
import useProfileForm from './useProfileForm.js';

export default function ProfileForm({ initial = {}, onSave }) {
  const {
    name,
    setName,
    color,
    setColor,
    avatar,
    error,
    handleFileChange,
    handleSubmit
  } = useProfileForm(initial, onSave);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.avatar} style={{ backgroundColor: color }}>
        {avatar ? <img src={avatar} alt="Avatar preview" /> : name.slice(0, 1).toUpperCase() || 'F'}
      </div>
      <label className="form-label" htmlFor="display-name">Display name</label>
      <input
        id="display-name"
        className={`form-control ${error ? 'is-invalid' : ''}`}
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        maxLength="30"
      />
      {error && <div className="invalid-feedback">{error}</div>}

      <label className="form-label mt-3" htmlFor="birthday">Birthday (optional)</label>
      <input id="birthday" type="date" className="form-control" />

      <label className="form-label mt-3" htmlFor="about">About you</label>
      <textarea
        id="about"
        className="form-control"
        maxLength="160"
        rows="2"
        placeholder="A little about your movie taste"
      />

      <label className="form-label mt-3" htmlFor="avatar-file">Avatar image</label>
      <input
        id="avatar-file"
        type="file"
        accept="image/*"
        className="form-control"
        onChange={handleFileChange}
      />

      <label className="form-label mt-3" htmlFor="avatar-color">Avatar color</label>
      <input
        id="avatar-color"
        type="color"
        className="form-control form-control-color"
        value={color}
        onChange={(event) => setColor(event.target.value)}
      />
      <button className="btn btn-primary mt-4">Save profile</button>
    </form>
  );
}
