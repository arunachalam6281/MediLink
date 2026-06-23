import api from './api';

const authService = {
  register: async (registerData) => {
    const response = await api.post('/api/auth/register', registerData);
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },

  testConnection: async () => {
    const response = await api.get('/api/auth/test');
    return response.data;
  }
};

export default authService;
