package com.medilink.service;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DashboardStatsDto;
import com.medilink.dto.DoctorProfileDto;
import com.medilink.dto.PatientProfileDto;

import java.util.List;

public interface AdminService {
    List<DoctorProfileDto> getAllDoctors();
    List<PatientProfileDto> getAllPatients();
    List<AppointmentDto> getAllAppointments();
    DoctorProfileDto updateDoctorStatus(Long doctorId, String status);
    DashboardStatsDto getDashboardStats();
}
