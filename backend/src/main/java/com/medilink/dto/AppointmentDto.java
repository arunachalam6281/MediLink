package com.medilink.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppointmentDto {
    private Long id;
    
    // Patient details
    private Long patientId;
    private String patientName;
    private String patientEmail;
    private String patientPhone;

    // Doctor details
    private Long doctorId;
    private String doctorName;
    private String doctorEmail;
    private String doctorSpecialization;
    private BigDecimal doctorConsultationFee;

    private LocalDateTime appointmentDate;
    private String status; // PENDING, ACCEPTED, REJECTED, CANCELLED, COMPLETED
    private String symptoms;
    private String prescription;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
