import api from './api';

const appointmentService = {
  bookAppointment: async (bookingData) => {
    const response = await api.post('/api/appointments', bookingData);
    return response.data;
  },

  getAppointmentDetails: async (id) => {
    const response = await api.get(`/api/appointments/${id}`);
    return response.data;
  },

  getPatientAppointments: async (patientId) => {
    const response = await api.get(`/api/appointments/patient/${patientId}`);
    return response.data;
  },

  getDoctorAppointments: async (doctorId) => {
    const response = await api.get(`/api/appointments/doctor/${doctorId}`);
    return response.data;
  },

  cancelAppointment: async (id) => {
    const response = await api.put(`/api/appointments/${id}/cancel`);
    return response.data;
  },

  rescheduleAppointment: async (id, rescheduleData) => {
    const response = await api.put(`/api/appointments/${id}/reschedule`, rescheduleData);
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.put(`/api/appointments/${id}/status`, null, {
      params: { status }
    });
    return response.data;
  },

  addPrescription: async (id, prescription) => {
    const response = await api.put(`/api/appointments/${id}/prescription`, { prescription });
    return response.data;
  }
};

export default appointmentService;
