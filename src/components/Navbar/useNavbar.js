import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function useNavbar() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setScrolled(window.scrollY > 16);
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  function signOut() {
    logout();
    navigate('/');
  }

  return { session, signOut, scrolled };
}