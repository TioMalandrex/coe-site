import { createContext, useContext, useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

const AppAuthContext = createContext(null);

const SESSION_KEY = 'coe_session';

export function AppAuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const users = await base44.asServiceRole.entities.AppUser.filter({ username });
    if (!users || users.length === 0) throw new Error('Usuário não encontrado.');
    const user = users[0];
    if (user.password !== password) throw new Error('Senha incorreta.');
    const session = { id: user.id, username: user.username, display_name: user.display_name, role: user.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setCurrentUser(session);
    return session;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  };

  return (
    <AppAuthContext.Provider value={{ currentUser, loading, login, logout }}>
      {children}
    </AppAuthContext.Provider>
  );
}

export function useAppAuth() {
  return useContext(AppAuthContext);
}