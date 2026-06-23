package com.medilink.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorProfileDto {
    private Long id;
    private Long userId;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;

    @NotBlank(message = "Full name is required")
    private String fullName;

    private String phone;

    @NotBlank(message = "Specialization is required")
    private String specialization;

    private Integer experienceYears;

    @NotNull(message = "Consultation fee is required")
    private BigDecimal consultationFee;

    private String availabilityHours;
    private String status; // ACTIVE, INACTIVE
}
