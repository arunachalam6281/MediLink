package com.medilink.controller;

import com.medilink.dto.AppointmentDto;
import com.medilink.dto.DashboardStatsDto;
import com.medilink.dto.DoctorProfileDto;
import com.medilink.dto.PatientProfileDto;
import com.medilink.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/doctors")
    public ResponseEntity<List<DoctorProfileDto>> getAllDoctors() {
        List<DoctorProfileDto> doctors = adminService.getAllDoctors();
        return ResponseEntity.ok(doctors);
    }

    @GetMapping("/patients")
    public ResponseEntity<List<PatientProfileDto>> getAllPatients() {
        List<PatientProfileDto> patients = adminService.getAllPatients();
        return ResponseEntity.ok(patients);
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> getAllAppointments() {
        List<AppointmentDto> appointments = adminService.getAllAppointments();
        return ResponseEntity.ok(appointments);
    }

    @PutMapping("/doctors/{id}/status")
    public ResponseEntity<DoctorProfileDto> updateDoctorStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        DoctorProfileDto doctorDto = adminService.updateDoctorStatus(id, status);
        return ResponseEntity.ok(doctorDto);
    }

    @GetMapping("/dashboard/stats")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        DashboardStatsDto stats = adminService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }
}
