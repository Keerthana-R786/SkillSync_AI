import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string, token?: string, name?: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      try {
        const { name, email } = JSON.parse(storedUser);
        setUser({
          id: '1',
          name,
          email,
          createdAt: new Date().toISOString()
        });
      } catch (e) {
        console.error("Failed to parse stored user", e);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password?: string, token?: string, name?: string) => {
    setIsLoading(true);

    // In a real app, you would validate the token if one is provided
    if (token) {
      localStorage.setItem('token', token);
    }

    // Construct user object
    const currentUser: User = {
      id: '1',
      name: name || email.split('@')[0],
      email: email,
      createdAt: new Date().toISOString(),
    };

    setUser(currentUser);

    // Persist user info
    localStorage.setItem('user', JSON.stringify({ name: currentUser.name, email }));

    setIsLoading(false);
  };

  const signup = async (name: string, email: string, password: string) => {
    // This function is less critical now as Signup page handles the API call and then calls login
    // But we keep it to satisfy the interface or if we want to move logic here
    setIsLoading(true);

    // Simulate some delay if called directly
    await new Promise(resolve => setTimeout(resolve, 500));

    const currentUser: User = {
      id: '1',
      email,
      name,
      createdAt: new Date().toISOString(),
    };

    setUser(currentUser);
    localStorage.setItem('user', JSON.stringify({ name, email }));
    // Note: Signup usually expects a token too, but if called manually we might not have one unless we mock it
    setIsLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
