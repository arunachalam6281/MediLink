import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosInstance from '../services/api';
import authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [profileId, setProfileId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('token');
      const storedUser = await AsyncStorage.getItem('user');
      const storedProfileId = await AsyncStorage.getItem('profileId');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        if (storedProfileId) {
          setProfileId(JSON.parse(storedProfileId));
        }
      }
    } catch (e) {
      console.error('Failed to load stored authentication data:', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await authService.login(email, password);
      
      const { token: jwtToken, user: userData, profileId: userProfileId } = res;

      await AsyncStorage.setItem('token', jwtToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      if (userProfileId) {
        await AsyncStorage.setItem('profileId', JSON.stringify(userProfileId));
      }

      setToken(jwtToken);
      setUser(userData);
      setProfileId(userProfileId);
      return { success: true };
    } catch (err) {
      console.error('Login error in Context:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (registerData) => {
    try {
      setLoading(true);
      const res = await authService.register(registerData);
      
      const { token: jwtToken, user: userData, profileId: userProfileId } = res;

      await AsyncStorage.setItem('token', jwtToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      if (userProfileId) {
        await AsyncStorage.setItem('profileId', JSON.stringify(userProfileId));
      }

      setToken(jwtToken);
      setUser(userData);
      setProfileId(userProfileId);
      return { success: true };
    } catch (err) {
      console.error('Registration error in Context:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('profileId');
      setToken(null);
      setUser(null);
      setProfileId(null);
    } catch (e) {
      console.error('Failed to clear storage on logout:', e);
    } finally {
      setLoading(false);
    }
  };

  // Utility to refresh user profile ID when profile updates
  const updateProfileId = async (id) => {
    try {
      await AsyncStorage.setItem('profileId', JSON.stringify(id));
      setProfileId(id);
    } catch (e) {
      console.error('Failed to save updated profile ID:', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        user,
        token,
        profileId,
        loading,
        login,
        register,
        logout,
        updateProfileId
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
