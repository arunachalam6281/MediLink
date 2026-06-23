package com.medilink.service.impl;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.BookAppointmentDto;
import com.medilink.dto.RescheduleAppointmentDto;
import com.medilink.entity.Appointment;
import com.medilink.entity.Doctor;
import com.medilink.entity.Patient;
import com.medilink.exception.BadRequestException;
import com.medilink.exception.ResourceNotFoundException;
import com.medilink.repository.AppointmentRepository;
import com.medilink.repository.DoctorRepository;
import com.medilink.repository.PatientRepository;
import com.medilink.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    @Override
    @Transactional
    public AppointmentDto bookAppointment(BookAppointmentDto bookAppointmentDto) {
        // Validate date is in the future
        if (bookAppointmentDto.getAppointmentDate().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Appointment date must be in the future");
        }

        Patient patient = patientRepository.findById(bookAppointmentDto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found for ID: " + bookAppointmentDto.getPatientId()));

        Doctor doctor = doctorRepository.findById(bookAppointmentDto.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found for ID: " + bookAppointmentDto.getDoctorId()));

        if (!"ACTIVE".equals(doctor.getStatus())) {
            throw new BadRequestException("Doctor is currently inactive and cannot accept appointments");
        }

        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .appointmentDate(bookAppointmentDto.getAppointmentDate())
                .status("PENDING")
                .symptoms(bookAppointmentDto.getSymptoms())
                .build();

        Appointment savedAppointment = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppointment);
    }

    @Override
    public AppointmentDto getAppointmentDetails(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));
        return mapToAppointmentDto(appointment);
    }

    @Override
    public List<AppointmentDto> getPatientAppointments(Long patientId) {
        if (!patientRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Patient not found for ID: " + patientId);
        }

        return appointmentRepository.findByPatientId(patientId).stream()
                .map(this::mapToAppointmentDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<AppointmentDto> getDoctorAppointments(Long doctorId) {
        if (!doctorRepository.existsById(doctorId)) {
            throw new ResourceNotFoundException("Doctor not found for ID: " + doctorId);
        }

        return appointmentRepository.findByDoctorId(doctorId).stream()
                .map(this::mapToAppointmentDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public AppointmentDto cancelAppointment(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        if ("COMPLETED".equals(appointment.getStatus()) || "CANCELLED".equals(appointment.getStatus())) {
            throw new BadRequestException("Appointment cannot be cancelled from state: " + appointment.getStatus());
        }

        appointment.setStatus("CANCELLED");
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppointment);
    }

    @Override
    @Transactional
    public AppointmentDto rescheduleAppointment(Long appointmentId, RescheduleAppointmentDto rescheduleDto) {
        if (rescheduleDto.getNewAppointmentDate().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("New appointment date must be in the future");
        }

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        if ("COMPLETED".equals(appointment.getStatus()) || "REJECTED".equals(appointment.getStatus()) || "CANCELLED".equals(appointment.getStatus())) {
            throw new BadRequestException("Appointment in status '" + appointment.getStatus() + "' cannot be rescheduled");
        }

        appointment.setAppointmentDate(rescheduleDto.getNewAppointmentDate());
        appointment.setStatus("PENDING"); // Reset to pending for doctor re-approval
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppointment);
    }

    @Override
    @Transactional
    public AppointmentDto updateAppointmentStatus(Long appointmentId, String status) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        String upperStatus = status.toUpperCase();
        // Verify valid status string
        if (!List.of("PENDING", "ACCEPTED", "REJECTED", "CANCELLED", "COMPLETED").contains(upperStatus)) {
            throw new BadRequestException("Invalid appointment status: " + status);
        }

        appointment.setStatus(upperStatus);
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppointment);
    }

    @Override
    @Transactional
    public AppointmentDto addPrescription(Long appointmentId, String prescription) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found for ID: " + appointmentId));

        if (!"ACCEPTED".equals(appointment.getStatus()) && !"COMPLETED".equals(appointment.getStatus())) {
            throw new BadRequestException("Prescription can only be added to accepted or completed appointments");
        }

        appointment.setPrescription(prescription);
        appointment.setStatus("COMPLETED"); // Completes the appointment when prescription is saved
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return mapToAppointmentDto(savedAppointment);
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
