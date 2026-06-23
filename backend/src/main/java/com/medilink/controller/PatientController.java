package com.medilink.controller;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.PatientProfileDto;
import com.medilink.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @GetMapping("/{id}")
    public ResponseEntity<PatientProfileDto> getPatientProfile(@PathVariable Long id) {
        PatientProfileDto profile = patientService.getPatientProfile(id);
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<PatientProfileDto> getPatientProfileByUserId(@PathVariable Long userId) {
        PatientProfileDto profile = patientService.getPatientProfileByUserId(userId);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PatientProfileDto> updatePatientProfile(
            @PathVariable Long id,
            @Valid @RequestBody PatientProfileDto profileDto) {
        PatientProfileDto updatedProfile = patientService.updatePatientProfile(id, profileDto);
        return ResponseEntity.ok(updatedProfile);
    }

    @GetMapping("/{id}/appointments")
    public ResponseEntity<List<AppointmentDto>> getAppointmentHistory(@PathVariable Long id) {
        List<AppointmentDto> appointments = patientService.getAppointmentHistory(id);
        return ResponseEntity.ok(appointments);
    }
}
