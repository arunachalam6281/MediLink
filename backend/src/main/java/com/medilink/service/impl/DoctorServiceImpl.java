package com.medilink.service.impl;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DoctorProfileDto;
import com.medilink.entity.Appointment;
import com.medilink.entity.Doctor;
import com.medilink.entity.User;
import com.medilink.exception.BadRequestException;
import com.medilink.exception.ResourceNotFoundException;
import com.medilink.repository.AppointmentRepository;
import com.medilink.repository.DoctorRepository;
import com.medilink.repository.UserRepository;
import com.medilink.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DoctorServiceImpl implements DoctorService {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;

    @Override
    public DoctorProfileDto getDoctorProfile(Long doctorId) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for ID: " + doctorId));
        return mapToProfileDto(doctor);
    }

    @Override
    public DoctorProfileDto getDoctorProfileByUserId(Long userId) {
        Doctor doctor = doctorRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for user ID: " + userId));
        return mapToProfileDto(doctor);
    }

    @Override
    @Transactional
    public DoctorProfileDto updateDoctorProfile(Long doctorId, DoctorProfileDto profileDto) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for ID: " + doctorId));

        // Update core User details
        User user = doctor.getUser();
        user.setFullName(profileDto.getFullName());
        user.setPhone(profileDto.getPhone());
        userRepository.save(user);

        // Update Doctor-specific details
        doctor.setSpecialization(profileDto.getSpecialization());
        doctor.setExperienceYears(profileDto.getExperienceYears());
        doctor.setConsultationFee(profileDto.getConsultationFee());
        doctor.setAvailabilityHours(profileDto.getAvailabilityHours());
        if (profileDto.getStatus() != null) {
            doctor.setStatus(profileDto.getStatus());
        }

        Doctor updatedDoctor = doctorRepository.save(doctor);
        return mapToProfileDto(updatedDoctor);
    }

    @Override
    public List<AppointmentDto> getAssignedAppointments(Long doctorId) {
        if (!doctorRepository.existsById(doctorId)) {
            throw new ResourceNotFoundException("Doctor not found for ID: " + doctorId);
        }

        return appointmentRepository.findByDoctorId(doctorId).stream()
                .map(this::mapToAppointmentDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public AppointmentDto acceptAppointment(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        if (!"PENDING".equals(appointment.getStatus())) {
            throw new BadRequestException("Appointment cannot be accepted from state: " + appointment.getStatus());
        }

        appointment.setStatus("ACCEPTED");
        Appointment savedAppt = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppt);
    }

    @Override
    @Transactional
    public AppointmentDto rejectAppointment(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        if (!"PENDING".equals(appointment.getStatus())) {
            throw new BadRequestException("Appointment cannot be rejected from state: " + appointment.getStatus());
        }

        appointment.setStatus("REJECTED");
        Appointment savedAppt = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppt);
    }

    @Override
    @Transactional
    public DoctorProfileDto updateAvailability(Long doctorId, String availabilityHours) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for ID: " + doctorId));

        doctor.setAvailabilityHours(availabilityHours);
        Doctor updatedDoctor = doctorRepository.save(doctor);
        return mapToProfileDto(updatedDoctor);
    }

    @Override
    public List<DoctorProfileDto> getAllActiveDoctors() {
        return doctorRepository.findByStatus("ACTIVE").stream()
                .map(this::mapToProfileDto)
                .collect(Collectors.toList());
    }

    private DoctorProfileDto mapToProfileDto(Doctor doctor) {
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
