import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../utils/api';

const UserContext = createContext(null);

function generateUserId() {
  return 'usr-' + Math.random().toString(36).slice(2, 10);
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initUser();
  }, []);

  async function initUser() {
    try {
      let userId = localStorage.getItem('cleancity-user-id');
      let userName = localStorage.getItem('cleancity-user-name');
      
      if (!userId) {
        userId = generateUserId();
        userName = 'Demo User';
        localStorage.setItem('cleancity-user-id', userId);
        localStorage.setItem('cleancity-user-name', userName);
      }

      const res = await api.registerUser(userId, userName || 'Demo User');
      setUser(res.data);
    } catch {
      // Fallback demo user
      const userId = localStorage.getItem('cleancity-user-id') || generateUserId();
      setUser({
        id: userId,
        name: 'Demo User',
        avatar: '🌍',
        points: 0,
        reportsCount: 0,
        cleanupsCount: 0,
        badges: []
      });
    } finally {
      setLoading(false);
    }
  }

  async function refreshUser() {
    if (!user) return;
    try {
      const res = await api.getUser(user.id);
      setUser(res.data);
    } catch {
      // ignore
    }
  }

  return (
    <UserContext.Provider value={{ user, loading, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
