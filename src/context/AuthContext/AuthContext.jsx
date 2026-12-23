import { createContext, useContext } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('flixora_users', []);
  const [session, setSession] = useLocalStorage('flixora_session', null);
  const [profile, setProfile] = useLocalStorage('flixora_profile', null);
  function signup(email, password) {
    if (users.some((user) => user.email === email)) {
      throw new Error('An account with this email already exists.');
    }
    setUsers((currentUsers) => [...currentUsers, { email, password }]);
    setSession({ email });
  }

  function login(email, password) {
    const account = users.find(
      (user) => user.email === email && user.password === password
    );
    if (!account) throw new Error('Email or password is incorrect.');
    setSession({ email });
  }

  function logout() {
    setSession(null);
  }

  return (
    <AuthContext.Provider value={{ users, session, profile, setProfile, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
