import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Android emulators communicate to host localhost via 10.0.2.2
// iOS emulators can directly access localhost (127.0.0.1)
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080';
// const API_BASE_URL = "http://172.100.130.216:8080"

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to automatically attach JWT Bearer tokens
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.error('Error reading auth token from storage:', e);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to format error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'An unexpected error occurred. Please try again.';
    
    if (error.response) {
      // Server responded with non-2xx status code
      if (error.response.data && error.response.data.message) {
        message = error.response.data.message;
      } else if (error.response.data && error.response.data.error) {
        message = error.response.data.error;
      }
    } else if (error.request) {
      // Request was made but no response received
      message = 'Network error: Cannot reach the MediLink server. Please check your connection.';
    }
    
    error.formattedMessage = message;
    return Promise.reject(error);
  }
);

export default api;
