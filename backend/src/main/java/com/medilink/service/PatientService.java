package com.medilink.service;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.PatientProfileDto;

import java.util.List;

public interface PatientService {
    PatientProfileDto getPatientProfile(Long patientId);
    PatientProfileDto getPatientProfileByUserId(Long userId);
    PatientProfileDto updatePatientProfile(Long patientId, PatientProfileDto profileDto);
    List<AppointmentDto> getAppointmentHistory(Long patientId);
}
