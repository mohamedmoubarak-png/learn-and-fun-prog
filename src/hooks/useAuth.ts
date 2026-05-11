import { useState, useEffect } from 'react';
import { User } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('codenity_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    setUser(data.user);
    localStorage.setItem('codenity_user', JSON.stringify(data.user));
    localStorage.setItem('codenity_token', data.token);
    return data.user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('codenity_user');
    localStorage.removeItem('codenity_token');
  };

  // Function to refresh user data (like XP)
  const refreshUserData = async () => {
    if (!user) return;
    const res = await fetch(`/api/user/${user.id}/progress`);
    const data = await res.json();
    if (data.user) {
      setUser(data.user);
      localStorage.setItem('codenity_user', JSON.stringify(data.user));
    }
  };

  return { user, login, logout, loading, refreshUserData };
}
