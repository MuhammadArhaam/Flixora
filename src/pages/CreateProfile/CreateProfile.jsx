import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ProfileForm from '../../forms/ProfileForm';
import styles from './CreateProfile.module.css';

export default function CreateProfile() {
  const { profile, setProfile } = useAuth();
  const navigate = useNavigate();

  function saveProfile(values) {
    setProfile(values);
    navigate('/browse');
  }

  return (
    <main className={`container ${styles.page}`}>
      <p className="eyebrow">MAKE IT YOURS</p>
      <h1>Create your profile</h1>
      <ProfileForm initial={profile || {}} onSave={saveProfile} />
    </main>
  );
}
