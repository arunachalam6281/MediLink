package com.medilink.controller;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DoctorProfileDto;
import com.medilink.dto.UpdateAvailabilityDto;
import com.medilink.service.DoctorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {

    private final DoctorService doctorService;

    @GetMapping
    public ResponseEntity<List<DoctorProfileDto>> getActiveDoctors() {
        List<DoctorProfileDto> doctors = doctorService.getAllActiveDoctors();
        return ResponseEntity.ok(doctors);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DoctorProfileDto> getDoctorProfile(@PathVariable Long id) {
        DoctorProfileDto profile = doctorService.getDoctorProfile(id);
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<DoctorProfileDto> getDoctorProfileByUserId(@PathVariable Long userId) {
        DoctorProfileDto profile = doctorService.getDoctorProfileByUserId(userId);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DoctorProfileDto> updateDoctorProfile(
            @PathVariable Long id,
            @Valid @RequestBody DoctorProfileDto profileDto) {
        DoctorProfileDto updatedProfile = doctorService.updateDoctorProfile(id, profileDto);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/{id}/availability")
    public ResponseEntity<DoctorProfileDto> updateAvailability(
            @PathVariable Long id,
            @Valid @RequestBody UpdateAvailabilityDto availabilityDto) {
        DoctorProfileDto updatedProfile = doctorService.updateAvailability(id, availabilityDto.getAvailabilityHours());
        return ResponseEntity.ok(updatedProfile);
    }

    @GetMapping("/{id}/appointments")
    public ResponseEntity<List<AppointmentDto>> getAssignedAppointments(@PathVariable Long id) {
        List<AppointmentDto> appointments = doctorService.getAssignedAppointments(id);
        return ResponseEntity.ok(appointments);
    }

    @PatchMapping("/appointments/{appointmentId}/accept")
    public ResponseEntity<AppointmentDto> acceptAppointment(@PathVariable Long appointmentId) {
        AppointmentDto appointmentDto = doctorService.acceptAppointment(appointmentId);
        return ResponseEntity.ok(appointmentDto);
    }

    @PatchMapping("/appointments/{appointmentId}/reject")
    public ResponseEntity<AppointmentDto> rejectAppointment(@PathVariable Long appointmentId) {
        AppointmentDto appointmentDto = doctorService.rejectAppointment(appointmentId);
        return ResponseEntity.ok(appointmentDto);
    }
}
