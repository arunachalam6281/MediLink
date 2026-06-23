package com.medilink.controller;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.BookAppointmentDto;
import com.medilink.dto.RescheduleAppointmentDto;
import com.medilink.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<AppointmentDto> bookAppointment(@Valid @RequestBody BookAppointmentDto bookAppointmentDto) {
        AppointmentDto appointmentDto = appointmentService.bookAppointment(bookAppointmentDto);
        return new ResponseEntity<>(appointmentDto, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AppointmentDto> getAppointmentDetails(@PathVariable Long id) {
        AppointmentDto appointmentDto = appointmentService.getAppointmentDetails(id);
        return ResponseEntity.ok(appointmentDto);
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<AppointmentDto>> getPatientAppointments(@PathVariable Long patientId) {
        List<AppointmentDto> appointments = appointmentService.getPatientAppointments(patientId);
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<AppointmentDto>> getDoctorAppointments(@PathVariable Long doctorId) {
        List<AppointmentDto> appointments = appointmentService.getDoctorAppointments(doctorId);
        return ResponseEntity.ok(appointments);
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<AppointmentDto> cancelAppointment(@PathVariable Long id) {
        AppointmentDto appointmentDto = appointmentService.cancelAppointment(id);
        return ResponseEntity.ok(appointmentDto);
    }

    @PutMapping("/{id}/reschedule")
    public ResponseEntity<AppointmentDto> rescheduleAppointment(
            @PathVariable Long id,
            @Valid @RequestBody RescheduleAppointmentDto rescheduleDto) {
        AppointmentDto appointmentDto = appointmentService.rescheduleAppointment(id, rescheduleDto);
        return ResponseEntity.ok(appointmentDto);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<AppointmentDto> updateAppointmentStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        AppointmentDto appointmentDto = appointmentService.updateAppointmentStatus(id, status);
        return ResponseEntity.ok(appointmentDto);
    }

    @PutMapping("/{id}/prescription")
    public ResponseEntity<AppointmentDto> addPrescription(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String prescription = body.get("prescription");
        AppointmentDto appointmentDto = appointmentService.addPrescription(id, prescription);
        return ResponseEntity.ok(appointmentDto);
    }
}
