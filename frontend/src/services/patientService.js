import api from './api';

const patientService = {
  getProfile: async (id) => {
    const response = await api.get(`/api/patients/${id}`);
    return response.data;
  },

  getProfileByUserId: async (userId) => {
    const response = await api.get(`/api/patients/user/${userId}`);
    return response.data;
  },

  updateProfile: async (id, profileData) => {
    const response = await api.put(`/api/patients/${id}`, profileData);
    return response.data;
  },

  getAppointmentHistory: async (id) => {
    const response = await api.get(`/api/patients/${id}/appointments`);
    return response.data;
  }
};

export default patientService;
