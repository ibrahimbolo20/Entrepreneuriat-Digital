import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, getToken, setToken, removeToken } from '../services/api';

export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
  location: string;
  sector: string;
  bio: string;
  joinDate: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateUser: (u: User) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restaurer la session au démarrage
  useEffect(() => {
    const restore = async () => {
      const token = getToken();
      if (!token) { setLoading(false); return; }
      try {
        const data = await authAPI.me();
        setUser(data.user);
      } catch {
        removeToken(); // token expiré ou invalide
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const data = await authAPI.login(email, password);
      setToken(data.token);
      setUser(data.user);
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err.message || 'Erreur de connexion.' };
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const data = await authAPI.register(name, email, password);
      setToken(data.token);
      setUser(data.user);
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err.message || 'Erreur d\'inscription.' };
    }
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  const updateUser = (u: User) => setUser(u);

  return (
    <AuthContext.Provider value={{
      user, loading, login, register, logout, updateUser,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
