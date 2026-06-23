package com.medilink.service;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DoctorProfileDto;

import java.util.List;

public interface DoctorService {
    DoctorProfileDto getDoctorProfile(Long doctorId);
    DoctorProfileDto getDoctorProfileByUserId(Long userId);
    DoctorProfileDto updateDoctorProfile(Long doctorId, DoctorProfileDto profileDto);
    List<AppointmentDto> getAssignedAppointments(Long doctorId);
    AppointmentDto acceptAppointment(Long appointmentId);
    AppointmentDto rejectAppointment(Long appointmentId);
    DoctorProfileDto updateAvailability(Long doctorId, String availabilityHours);
    List<DoctorProfileDto> getAllActiveDoctors();
}
