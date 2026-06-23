package com.medilink.service;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.BookAppointmentDto;
import com.medilink.dto.RescheduleAppointmentDto;

import java.util.List;

public interface AppointmentService {
    AppointmentDto bookAppointment(BookAppointmentDto bookAppointmentDto);
    AppointmentDto getAppointmentDetails(Long appointmentId);
    List<AppointmentDto> getPatientAppointments(Long patientId);
    List<AppointmentDto> getDoctorAppointments(Long doctorId);
    AppointmentDto cancelAppointment(Long appointmentId);
    AppointmentDto rescheduleAppointment(Long appointmentId, RescheduleAppointmentDto rescheduleDto);
    AppointmentDto updateAppointmentStatus(Long appointmentId, String status);
    AppointmentDto addPrescription(Long appointmentId, String prescription);
}
