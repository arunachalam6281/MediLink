package com.medilink.service.impl;

import com.medilink.dto.AuthResponseDto;
import com.medilink.dto.LoginDto;
import com.medilink.dto.RegisterDto;
import com.medilink.dto.UserDto;
import com.medilink.entity.Doctor;
import com.medilink.entity.Patient;
import com.medilink.entity.Role;
import com.medilink.entity.User;
import com.medilink.exception.BadRequestException;
import com.medilink.exception.ResourceNotFoundException;
import com.medilink.repository.DoctorRepository;
import com.medilink.repository.PatientRepository;
import com.medilink.repository.RoleRepository;
import com.medilink.repository.UserRepository;
import com.medilink.security.JwtTokenProvider;
import com.medilink.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    @Transactional
    public AuthResponseDto register(RegisterDto registerDto) {
        // 1. Check if email exists
        if (userRepository.existsByEmail(registerDto.getEmail())) {
            throw new BadRequestException("Email is already registered");
        }

        // 2. Format and find role
        String roleName = registerDto.getRole().toUpperCase();
        if (!roleName.startsWith("ROLE_")) {
            roleName = "ROLE_" + roleName;
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + registerDto.getRole()));

        // 3. Create core User entity
        User user = User.builder()
                .email(registerDto.getEmail())
                .password(passwordEncoder.encode(registerDto.getPassword()))
                .fullName(registerDto.getFullName())
                .phone(registerDto.getPhone())
                .role(role)
                .build();

        User savedUser = userRepository.save(user);
        Long profileId = null;

        // 4. Create and link specific profiles based on Role
        if (roleName.equals("ROLE_PATIENT")) {
            Patient patient = Patient.builder()
                    .user(savedUser)
                    .dateOfBirth(registerDto.getDateOfBirth())
                    .gender(registerDto.getGender())
                    .bloodGroup(registerDto.getBloodGroup())
                    .medicalHistory(registerDto.getMedicalHistory())
                    .emergencyContact(registerDto.getEmergencyContact())
                    .build();
            Patient savedPatient = patientRepository.save(patient);
            profileId = savedPatient.getId();

        } else if (roleName.equals("ROLE_DOCTOR")) {
            // Verify doctor registration details are provided
            if (registerDto.getSpecialization() == null || registerDto.getConsultationFee() == null) {
                throw new BadRequestException("Doctor specialization and consultation fee are required");
            }

            Doctor doctor = Doctor.builder()
                    .user(savedUser)
                    .specialization(registerDto.getSpecialization())
                    .experienceYears(registerDto.getExperienceYears())
                    .consultationFee(registerDto.getConsultationFee())
                    .availabilityHours(registerDto.getAvailabilityHours())
                    .status("ACTIVE")
                    .build();
            Doctor savedDoctor = doctorRepository.save(doctor);
            profileId = savedDoctor.getId();
        }

        // 5. Generate token directly for the newly registered user
        String token = jwtTokenProvider.generateToken(savedUser.getEmail());

        // 6. Build response DTO
        UserDto userDto = UserDto.builder()
                .id(savedUser.getId())
                .email(savedUser.getEmail())
                .fullName(savedUser.getFullName())
                .phone(savedUser.getPhone())
                .role(role.getName())
                .build();

        return AuthResponseDto.builder()
                .token(token)
                .user(userDto)
                .profileId(profileId)
                .build();
    }

    @Override
    public AuthResponseDto login(LoginDto loginDto) {
        // 1. Authenticate user credentials using Spring Security AuthenticationManager
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginDto.getEmail(),
                        loginDto.getPassword()
                )
        );

        // 2. Set authentication context
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 3. Generate token
        String token = jwtTokenProvider.generateToken(authentication);

        // 4. Retrieve complete user details
        User user = userRepository.findByEmail(loginDto.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + loginDto.getEmail()));

        // 5. Retrieve profile ID depending on role
        Long profileId = null;
        String roleName = user.getRole().getName();
        if ("ROLE_PATIENT".equals(roleName)) {
            profileId = patientRepository.findByUserId(user.getId())
                    .map(Patient::getId)
                    .orElse(null);
        } else if ("ROLE_DOCTOR".equals(roleName)) {
            profileId = doctorRepository.findByUserId(user.getId())
                    .map(Doctor::getId)
                    .orElse(null);
        }

        // 6. Build response DTO
        UserDto userDto = UserDto.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phone(user.getPhone())
                .role(roleName)
                .build();

        return AuthResponseDto.builder()
                .token(token)
                .user(userDto)
                .profileId(profileId)
                .build();
    }
}
