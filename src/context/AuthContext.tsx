import React, {createContext,useContext, useEffect, useState} from 'react';

import { User, Profile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  token: string | null;
  loading: boolean;
  name: string;
  error: string | null;

  setName: (name: string) => void;
  setError: (err: string | null) => void;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;

  updateProfile: (profileData: Partial<Profile>) => Promise<void>;
  fetchProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'personalab_token';
const USER_KEY = 'personalab_user';
const PROFILE_KEY = 'personalab_profile';
const NICKNAME_KEY = 'personalab_nickname';

export const AuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setNameState] = useState<string>(() => {
    return localStorage.getItem(NICKNAME_KEY) || '';
  });

  const setName = (newName: string) => {
    setNameState(newName);
    localStorage.setItem(NICKNAME_KEY, newName);
  };

  const fetchProfile = async () => {
    try {
      const storedProfile = localStorage.getItem(PROFILE_KEY);

      if (!storedProfile) {
        setProfile(null);
        return;
      }

      const parsedProfile = JSON.parse(storedProfile) as Profile;
      setProfile(parsedProfile);
    } catch (err) {
      console.error('Erro ao carregar perfil local:', err);
      localStorage.removeItem(PROFILE_KEY);
      setProfile(null);
    }
  };

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_KEY);
      const storedProfile = localStorage.getItem(PROFILE_KEY);

      if (storedToken && storedUser) {
        const parsedUser = JSON.parse(storedUser) as User;

        setToken(storedToken);
        setUser(parsedUser);
      }

      if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile) as Profile;
        setProfile(parsedProfile);
      }
    } catch (err) {
      console.error('Erro ao restaurar sessão local:', err);

      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(PROFILE_KEY);

      setToken(null);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const createLocalSession = async (
    email: string,
    password: string
  ) => {
    setError(null);
    setLoading(true);

    try {
      if (!email.trim() || !password.trim()) {
        throw new Error('Preencha o e-mail e a senha.');
      }

      const localUser: User = {
        id: `demo-user-${Date.now()}`,
        email: email.trim(),
        createdAt: new Date().toISOString()
      };

      const localToken = `demo-token-${Date.now()}`;

      setUser(localUser);
      setToken(localToken);

      localStorage.setItem(TOKEN_KEY, localToken);
      localStorage.setItem(USER_KEY, JSON.stringify(localUser));
    } catch (err: any) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro ao iniciar sessão.';

      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const login = async (
    email: string,
    password: string
  ) => {
    await createLocalSession(email, password);
  };

  const register = async (
    email: string,
    password: string
  ) => {
    await createLocalSession(email, password);
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    setToken(null);
    setNameState('');
    setError(null);

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(NICKNAME_KEY);
  };

  const updateProfile = async (
    profileData: Partial<Profile>
  ) => {
    setError(null);

    try {
      const updatedProfile = {
        ...(profile || {}),
        ...profileData
      } as Profile;

      setProfile(updatedProfile);

      localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(updatedProfile)
      );
    } catch (err: any) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro ao atualizar perfil.';

      setError(message);
      throw new Error(message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        loading,
        name,
        error,
        setName,
        setError,
        login,
        register,
        logout,
        updateProfile,
        fetchProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      'useAuth deve ser usado dentro de um AuthProvider'
    );
  }

  return context;
};