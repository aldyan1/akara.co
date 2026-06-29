import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const storedToken = localStorage.getItem('akara_token');
      const storedUser = localStorage.getItem('akara_user');

      if (storedToken) {
        try {
          // Attempt to get fresh user profile from backend
          const freshUser = await authService.getProfile();
          setUser(freshUser);
          localStorage.setItem('akara_user', JSON.stringify(freshUser));
        } catch (error) {
          console.warn('Backend offline or token expired. Using local fallback user if exists:', error.message);
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            // Clear expired or invalid credentials
            localStorage.removeItem('akara_token');
            localStorage.removeItem('akara_user');
          }
        }
      } else if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const login = async (email, password) => {
    try {
      // 1. Try backend authentication
      const data = await authService.login(email, password);
      
      const loggedUser = {
        id: data.id,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        role: data.role,
        avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
      };

      setUser(loggedUser);
      localStorage.setItem('akara_token', data.token);
      localStorage.setItem('akara_user', JSON.stringify(loggedUser));
      return loggedUser;
    } catch (error) {
      console.warn('Backend login failed or server unreachable. Attempting fallback mock auth:', error.message);
      
      // If it's an actual authentication error (e.g. 401 Unauthorized), propagate it
      if (error.response && error.response.status === 401) {
        throw new Error('Email atau password salah.');
      }
      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }

      // 2. Mock Fallback Mode (Runs when server is offline/unreachable)
      return new Promise((resolve, reject) => {
        if (email === 'admin123@gmail.com' && password === 'admin123') {
          const adminUser = {
            id: 1,
            full_name: 'Admin Akara',
            email: 'admin123@gmail.com',
            phone: '081122334455',
            role: 'admin',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
          };
          setUser(adminUser);
          localStorage.setItem('akara_user', JSON.stringify(adminUser));
          localStorage.setItem('akara_token', 'mock-admin-token-xyz');
          resolve(adminUser);
        } else if (email === 'customer@akara.co' && password === 'user123') {
          const customerUser = {
            id: 2,
            full_name: 'Budi Santoso',
            email: 'customer@akara.co',
            phone: '081234567890',
            role: 'customer',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
          };
          setUser(customerUser);
          localStorage.setItem('akara_user', JSON.stringify(customerUser));
          localStorage.setItem('akara_token', 'mock-customer-token-xyz');
          resolve(customerUser);
        } else {
          // Dynamic signup/fallback for generic user logins during offline demo
          const genericUser = {
            id: Date.now(),
            full_name: email.split('@')[0].toUpperCase(),
            email: email,
            phone: '0899999999',
            role: 'customer',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
          };
          setUser(genericUser);
          localStorage.setItem('akara_user', JSON.stringify(genericUser));
          localStorage.setItem('akara_token', 'mock-generic-token-xyz');
          resolve(genericUser);
        }
      });
    }
  };

  const register = async (userData) => {
    try {
      // 1. Try backend registration
      const data = await authService.register(userData);
      
      const newUser = {
        id: data.id,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        role: data.role,
        avatar: data.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      };

      setUser(newUser);
      localStorage.setItem('akara_token', data.token);
      localStorage.setItem('akara_user', JSON.stringify(newUser));
      return newUser;
    } catch (error) {
      console.warn('Backend registration failed. Attempting fallback mock register:', error.message);
      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }

      // 2. Mock Fallback Mode
      return new Promise((resolve) => {
        const newUser = {
          id: Date.now(),
          full_name: userData.full_name,
          email: userData.email,
          phone: userData.phone,
          role: 'customer',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
        };
        setUser(newUser);
        localStorage.setItem('akara_user', JSON.stringify(newUser));
        localStorage.setItem('akara_token', 'mock-register-token-xyz');
        resolve(newUser);
      });
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('akara_token');
    localStorage.removeItem('akara_user');
  };

  const updateProfile = (profileData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem('akara_user', JSON.stringify(updatedUser));
        resolve(updatedUser);
      }, 500);
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
