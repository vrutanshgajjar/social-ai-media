import { createContext, useEffect, useState } from 'react';
import { getMe } from '../api/auth';

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const token = localStorage.getItem('token');
      if (!token) { setReady(true); return; }
      try { setUser(await getMe()); } catch {}
      setReady(true);
    })();
  }, []);

  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  return (
    <AuthContext.Provider value={{ user, setUser, ready, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
