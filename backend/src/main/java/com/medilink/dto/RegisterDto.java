package com.medilink.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterDto {

    // General User Fields
    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    @Size(max = 100)
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 255, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "Full name is required")
    @Size(max = 100)
    private String fullName;

    @Size(max = 20)
    private String phone;

    @NotBlank(message = "Role is required (e.g., PATIENT, DOCTOR, ADMIN)")
    private String role; // "PATIENT", "DOCTOR", "ADMIN"

    // Patient Specific Fields (Optional, ignored if role is DOCTOR/ADMIN)
    private LocalDate dateOfBirth;
    private String gender;
    private String bloodGroup;
    private String medicalHistory;
    private String emergencyContact;

    // Doctor Specific Fields (Optional, ignored if role is PATIENT/ADMIN)
    private String specialization;
    private Integer experienceYears;
    private BigDecimal consultationFee;
    private String availabilityHours;
}
