import api from './api';

const adminService = {
  getAllDoctors: async () => {
    const response = await api.get('/api/admin/doctors');
    return response.data;
  },

  getAllPatients: async () => {
    const response = await api.get('/api/admin/patients');
    return response.data;
  },

  getAllAppointments: async () => {
    const response = await api.get('/api/admin/appointments');
    return response.data;
  },

  updateDoctorStatus: async (id, status) => {
    const response = await api.put(`/api/admin/doctors/${id}/status`, null, {
      params: { status }
    });
    return response.data;
  },

  getDashboardStats: async () => {
    const response = await api.get('/api/admin/dashboard/stats');
    return response.data;
  }
};

export default adminService;
