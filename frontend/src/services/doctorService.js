import api from './api';

const doctorService = {
  getActiveDoctors: async () => {
    const response = await api.get('/api/doctors');
    return response.data;
  },

  getProfile: async (id) => {
    const response = await api.get(`/api/doctors/${id}`);
    return response.data;
  },

  getProfileByUserId: async (userId) => {
    const response = await api.get(`/api/doctors/user/${userId}`);
    return response.data;
  },

  updateProfile: async (id, profileData) => {
    const response = await api.put(`/api/doctors/${id}`, profileData);
    return response.data;
  },

  updateAvailability: async (id, availabilityHours) => {
    const response = await api.put(`/api/doctors/${id}/availability`, { availabilityHours });
    return response.data;
  },

  getAssignedAppointments: async (id) => {
    const response = await api.get(`/api/doctors/${id}/appointments`);
    return response.data;
  },

  acceptAppointment: async (appointmentId) => {
    const response = await api.patch(`/api/doctors/appointments/${appointmentId}/accept`);
    return response.data;
  },

  rejectAppointment: async (appointmentId) => {
    const response = await api.patch(`/api/doctors/appointments/${appointmentId}/reject`);
    return response.data;
  }
};

export default doctorService;
