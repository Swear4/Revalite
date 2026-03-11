import React, { createContext, useState, useEffect } from 'react';
import API_URL from '../config/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const isPremiumSilver = user && user.isPremiumSilver;
  const isPremiumGold = user && user.isPremiumGold;
  const isPremiumUser = isPremiumSilver || isPremiumGold;

  const API = `${API_URL}/api`;

  useEffect(() => {
  const checkLoggedIn = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (token) {
        const response = await fetch(`${API}/auth/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setIsAuthenticated(true);
          
          localStorage.setItem('user', JSON.stringify(userData));
        } else {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
          setIsAuthenticated(false);
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
    } finally {
      setLoading(false);
    }
  };

  checkLoggedIn();
}, []);

const login = async (email, password) => {
  try {
    const response = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({
        _id: data._id,
        username: data.username,
        email: data.email,
        isPremium: data.isPremium,
        role: data.role,
      }));
      
      setUser(data);
      setIsAuthenticated(true);
      return { success: true };
    } else {
      return { success: false, message: data.message || 'Login failed' };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'An error occurred during login. Please check your connection.' };
  }
};

  const register = async (username, email, password) => {
    try {
      const response = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        setUser(data);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'An error occurred during registration. Please check your connection.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const refreshUserData = async () => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const response = await fetch(`${API}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setIsAuthenticated(true);
        
        // Mettre à jour les infos stockées
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      } else {
          throw new Error('Échec du rafraîchissement des données utilisateur');
        }
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement des données utilisateur:', error);
      return false;
    }
  };

  const upgradeToPremium = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return { success: false, message: 'Not authenticated' };

      const response = await fetch(`${API}/auth/premium`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok) {
        setUser({
          ...user,
          isPremium: true
        });
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Failed to upgrade' };
      }
    } catch (error) {
      console.error('Upgrade error:', error);
      return { success: false, message: 'An error occurred during upgrade. Please check your connection.' };
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAuthenticated, 
        loading,
        isPremiumUser,
        isPremiumSilver,
        isPremiumGold,
        login,
        register,
        logout,
        refreshUserData,
        upgradeToPremium,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};