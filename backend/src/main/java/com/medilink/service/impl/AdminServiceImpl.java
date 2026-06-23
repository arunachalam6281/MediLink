package com.medilink.service.impl;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DashboardStatsDto;
import com.medilink.dto.DoctorProfileDto;
import com.medilink.dto.PatientProfileDto;
import com.medilink.entity.Appointment;
import com.medilink.entity.Doctor;
import com.medilink.entity.Patient;
import com.medilink.exception.BadRequestException;
import com.medilink.exception.ResourceNotFoundException;
import com.medilink.repository.AppointmentRepository;
import com.medilink.repository.DoctorRepository;
import com.medilink.repository.PatientRepository;
import com.medilink.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    @Override
    public List<DoctorProfileDto> getAllDoctors() {
        return doctorRepository.findAll().stream()
                .map(this::mapToDoctorDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<PatientProfileDto> getAllPatients() {
        return patientRepository.findAll().stream()
                .map(this::mapToPatientDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<AppointmentDto> getAllAppointments() {
        return appointmentRepository.findAll().stream()
                .map(this::mapToAppointmentDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public DoctorProfileDto updateDoctorStatus(Long doctorId, String status) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for ID: " + doctorId));

        String upperStatus = status.toUpperCase();
        if (!"ACTIVE".equals(upperStatus) && !"INACTIVE".equals(upperStatus)) {
            throw new BadRequestException("Invalid status: " + status + ". Use ACTIVE or INACTIVE.");
        }

        doctor.setStatus(upperStatus);
        Doctor updatedDoctor = doctorRepository.save(doctor);
        return mapToDoctorDto(updatedDoctor);
    }

    @Override
    public DashboardStatsDto getDashboardStats() {
        long totalDoctors = doctorRepository.count();
        long totalPatients = patientRepository.count();
        List<Appointment> appointments = appointmentRepository.findAll();
        long totalAppointments = appointments.size();

        long pending = 0;
        long accepted = 0;
        long completed = 0;
        long cancelled = 0;
        BigDecimal earnings = BigDecimal.ZERO;

        for (Appointment appt : appointments) {
            String status = appt.getStatus().toUpperCase();
            switch (status) {
                case "PENDING":
                    pending++;
                    break;
                case "ACCEPTED":
                    accepted++;
                    break;
                case "COMPLETED":
                    completed++;
                    // Add consultation fee to total earnings if status is COMPLETED
                    BigDecimal fee = appt.getDoctor().getConsultationFee();
                    if (fee != null) {
                        earnings = earnings.add(fee);
                    }
                    break;
                case "CANCELLED":
                    cancelled++;
                    break;
                default:
                    break;
            }
        }

        return DashboardStatsDto.builder()
                .totalDoctors(totalDoctors)
                .totalPatients(totalPatients)
                .totalAppointments(totalAppointments)
                .pendingAppointments(pending)
                .acceptedAppointments(accepted)
                .completedAppointments(completed)
                .cancelledAppointments(cancelled)
                .totalEarnings(earnings)
                .build();
    }

    private DoctorProfileDto mapToDoctorDto(Doctor doctor) {
        return DoctorProfileDto.builder()
                .id(doctor.getId())
                .userId(doctor.getUser().getId())
                .email(doctor.getUser().getEmail())
                .fullName(doctor.getUser().getFullName())
                .phone(doctor.getUser().getPhone())
                .specialization(doctor.getSpecialization())
                .experienceYears(doctor.getExperienceYears())
                .consultationFee(doctor.getConsultationFee())
                .availabilityHours(doctor.getAvailabilityHours())
                .status(doctor.getStatus())
                .build();
    }

    private PatientProfileDto mapToPatientDto(Patient patient) {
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

    private AppointmentDto mapToAppointmentDto(Appointment appt) {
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
