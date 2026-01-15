import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../api';

interface User {
  id: number;
  username: string;
  device_id: string;
  token?: string;
}

interface Profile {
  wallet_balance: number;
  xp: number;
  rank: string;
  device_id: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  login: (username: string) => Promise<void>;
  logout: () => void;
  fetchProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock login for now
  const login = async (username: string) => {
    // In a real app, we would authenticate with Supabase/Django and get a token.
    // Here we simulate by setting a user object.
    const mockUser: User = {
        id: 1,
        username,
        device_id: 'device_123',
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));

    // Set the Mock Auth header for future requests
    api.defaults.headers.common['X-Mock-User-ID'] = mockUser.id;

    await fetchProfile();
  };

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/profile`);
      setProfile(response.data);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    }
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem('user');
    delete api.defaults.headers.common['X-Mock-User-ID'];
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      api.defaults.headers.common['X-Mock-User-ID'] = parsedUser.id;
      fetchProfile();
    }
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, login, logout, fetchProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
