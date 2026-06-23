package com.medilink.service.impl;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.PatientProfileDto;
import com.medilink.entity.Patient;
import com.medilink.entity.User;
import com.medilink.exception.ResourceNotFoundException;
import com.medilink.repository.AppointmentRepository;
import com.medilink.repository.PatientRepository;
import com.medilink.repository.UserRepository;
import com.medilink.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;

    @Override
    public PatientProfileDto getPatientProfile(Long patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for ID: " + patientId));
        return mapToProfileDto(patient);
    }

    @Override
    public PatientProfileDto getPatientProfileByUserId(Long userId) {
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for user ID: " + userId));
        return mapToProfileDto(patient);
    }

    @Override
    @Transactional
    public PatientProfileDto updatePatientProfile(Long patientId, PatientProfileDto profileDto) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for ID: " + patientId));

        // Update core User details
        User user = patient.getUser();
        user.setFullName(profileDto.getFullName());
        user.setPhone(profileDto.getPhone());
        userRepository.save(user);

        // Update Patient-specific details
        patient.setDateOfBirth(profileDto.getDateOfBirth());
        patient.setGender(profileDto.getGender());
        patient.setBloodGroup(profileDto.getBloodGroup());
        patient.setMedicalHistory(profileDto.getMedicalHistory());
        patient.setEmergencyContact(profileDto.getEmergencyContact());

        Patient updatedPatient = patientRepository.save(patient);
        return mapToProfileDto(updatedPatient);
    }

    @Override
    public List<AppointmentDto> getAppointmentHistory(Long patientId) {
        // Verify patient exists
        if (!patientRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Patient not found for ID: " + patientId);
        }

        return appointmentRepository.findByPatientId(patientId).stream()
                .map(this::mapToAppointmentDto)
                .collect(Collectors.toList());
    }

    private PatientProfileDto mapToProfileDto(Patient patient) {
        return PatientProfileDto.builder()
                .id(patient.getId())
                .userId(patient.getUser().getId())
                .email(patient.getUser().getEmail())
                .fullName(patient.getUser().getFullName())
                .phone(patient.getUser().getPhone())
                .dateOfBirth(patient.getDateOfBirth())
                .gender(patient.getGender())
                .bloodGroup(patient.getBloodGroup())
                .medicalHistory(patient.getMedicalHistory())
                .emergencyContact(patient.getEmergencyContact())
                .build();
    }

    private AppointmentDto mapToAppointmentDto(com.medilink.entity.Appointment appt) {
        return AppointmentDto.builder()
                .id(appt.getId())
                .patientId(appt.getPatient().getId())
                .patientName(appt.getPatient().getUser().getFullName())
                .patientEmail(appt.getPatient().getUser().getEmail())
                .patientPhone(appt.getPatient().getUser().getPhone())
                .doctorId(appt.getDoctor().getId())
                .doctorName(appt.getDoctor().getUser().getFullName())
                .doctorEmail(appt.getDoctor().getUser().getEmail())
                .doctorSpecialization(appt.getDoctor().getSpecialization())
                .doctorConsultationFee(appt.getDoctor().getConsultationFee())
                .appointmentDate(appt.getAppointmentDate())
                .status(appt.getStatus())
                .symptoms(appt.getSymptoms())
                .prescription(appt.getPrescription())
                .createdAt(appt.getCreatedAt())
                .updatedAt(appt.getUpdatedAt())
                .build();
    }
}
