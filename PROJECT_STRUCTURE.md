# MediLink Project Structure Guide

This document details the file and package layout of the **MediLink** repository, explaining the architectural responsibilities of each directory.

---

## Complete Folder Directory Hierarchy

```
MediLink/
├── LICENSE                   # Open-source MIT License
├── README.md                 # Project Overview & Quick Start
├── PROJECT_STRUCTURE.md      # Repository architecture description
├── API_DOCUMENTATION.md      # REST Controller endpoints specs
├── DEPLOYMENT_GUIDE.md       # Guides for local, Docker, Railway, and EAS
├── TESTING_GUIDE.md          # Guides for Postman/Thunder Client and QA checklist
├── GITHUB_SHOWCASE.md        # Portfolio, resume, and showcase bios
├── RELEASE_CHECKLIST.md      # Final code quality validation tasks
│
├── backend/                  # Spring Boot 3 Java Maven Application
│   ├── pom.xml               # Maven configuration
│   └── src/
│       └── main/
│           ├── java/com/medilink/
│           │   ├── MediLinkApplication.java  # Main application entry point
│           │   │
│           │   ├── config/                   # Global configuration beans
│           │   │   └── SecurityConfig.java   # Spring Security permissions
│           │   │
│           │   ├── controller/               # REST API Controllers
│           │   │   ├── AuthController.java
│           │   │   ├── PatientController.java
│           │   │   ├── DoctorController.java
│           │   │   ├── AppointmentController.java
│           │   │   └── AdminController.java
│           │   │
│           │   ├── dto/                      # Data Transfer Objects
│           │   │   ├── RegisterDto.java
│           │   │   ├── LoginDto.java
│           │   │   ├── UserDto.java
│           │   │   ├── PatientProfileDto.java
│           │   │   ├── DoctorProfileDto.java
│           │   │   ├── UpdateAvailabilityDto.java
│           │   │   ├── BookAppointmentDto.java
│           │   │   ├── RescheduleAppointmentDto.java
│           │   │   ├── AppointmentDto.java
│           │   │   └── DashboardStatsDto.java
│           │   │
│           │   ├── entity/                   # JPA / Hibernate Database Entities
│           │   │   ├── Role.java
│           │   │   ├── User.java
│           │   │   ├── Patient.java
│           │   │   ├── Doctor.java
│           │   │   └── Appointment.java
│           │   │
│           │   ├── exception/                # Exception handlers
│           │   │   ├── ResourceNotFoundException.java
│           │   │   ├── BadRequestException.java
│           │   │   ├── ErrorDetails.java     # Error response structure
│           │   │   └── GlobalExceptionHandler.java
│           │   │
│           │   ├── repository/               # JPA Repositories (Data Access Layer)
│           │   │   ├── RoleRepository.java
│           │   │   ├── UserRepository.java
│           │   │   ├── PatientRepository.java
│           │   │   ├── DoctorRepository.java
│           │   │   └── AppointmentRepository.java
│           │   │
│           │   ├── security/                 # Security logic filters
│           │   │   ├── CustomUserDetailsService.java
│           │   │   ├── JwtTokenProvider.java # Token manager
│           │   │   ├── JwtAuthenticationFilter.java
│           │   │   └── JwtAuthenticationEntryPoint.java
│           │   │
│           │   └── service/                  # Business Logic Layer
│           │       ├── UserService.java
│           │       ├── AuthService.java
│           │       ├── PatientService.java
│           │       ├── DoctorService.java
│           │       ├── AppointmentService.java
│           │       ├── AdminService.java
│           │       └── impl/                 # Service Implementations
│           │           ├── UserServiceImpl.java
│           │           ├── AuthServiceImpl.java
│           │           ├── PatientServiceImpl.java
│           │           ├── DoctorServiceImpl.java
│           │           ├── AppointmentServiceImpl.java
│           │           └── AdminServiceImpl.java
│           └── resources/
│               ├── application.properties    # Configuration values
│               └── db/
│                   └── schema.sql            # DB setup & role seeds
│
└── frontend/                 # React Native / Expo Mobile Client
    ├── package.json          # Project node packages
    ├── App.js                # App context entry point
    └── src/
        ├── components/       # Custom reusable visual elements
        │   ├── CustomButton.js
        │   ├── CustomInput.js
        │   ├── LoadingSpinner.js
        │   ├── ErrorMessage.js
        │   ├── AppointmentCard.js
        │   └── DoctorCard.js
        │
        ├── context/          # State providers
        │   └── AuthContext.js# AsyncStorage & JWT global controller
        │
        ├── navigation/       # React Navigation structure
        │   ├── RootNavigator.js
        │   ├── AuthNavigator.js
        │   ├── PatientNavigator.js
        │   ├── DoctorNavigator.js
        │   └── AdminNavigator.js
        │
        ├── screens/          # Main user interface layouts
        │   ├── auth/         # Login, Register
        │   ├── patient/      # Home, Profile, Update, Bookings, History
        │   ├── doctor/       # Home, Profile, Update, Availability
        │   └── admin/        # Dashboard, Doctors, Patients, Appointments
        │
        ├── services/         # API Service requests
        │   ├── api.js        # Axios instance & interceptors
        │   ├── authService.js
        │   ├── patientService.js
        │   ├── doctorService.js
        │   ├── appointmentService.js
        │   └── adminService.js
        │
        └── theme/
            └── theme.js      # Color codes, fonts, spacing tokens
```

---

## Package and Directory Architectural Responsibilities

### Backend

1. **`com.medilink.config`**:
   Configures core system mechanisms, such as defining route permission filters, configuring the password BCrypt hashing algorithm, stateless session management, and CORS overrides.
2. **`com.medilink.controller`**:
   The API entry tier. Exposes endpoints using `@RestController`, receives HTTP requests, triggers payload validations with `@Valid`, maps parameters, and outputs standard `ResponseEntity` responses.
3. **`com.medilink.dto`**:
   Data Transfer Objects (DTOs) decouple the database schema layout from the HTTP payload interface, safeguarding internally confidential entity details.
4. **`com.medilink.entity`**:
   Java classes mapping to the MySQL database tables. Handled via JPA / Jakarta Persistence annotations (`@Entity`, `@Table`, `@ManyToOne`, `@OneToOne`).
5. **`com.medilink.exception`**:
   Captures application errors (entity missing, bad parameters) and converts them into formatted REST payloads utilizing a `@ControllerAdvice` global handler.
6. **`com.medilink.repository`**:
   Data Access Object (DAO) interface layer mapping directly to JPA. Handles database CRUD logic and SQL lookup conversions.
7. **`com.medilink.security`**:
   Core Spring Security integrations. Parses JWT hashes, validates signature validity, and sets user authentication contexts on incoming requests.
8. **`com.medilink.service`**:
   The business logic core of MediLink. Implements validation constraints, toggles statuses, updates profile associations, and processes bookings.

### Frontend

1. **`components/`**:
   Encapsulates layout snippets (like loading indicators, input text controls, appointment cards) to avoid layout duplication across screens.
2. **`context/`**:
   Manages global states like logged-in user structures and active JWT tokens. Interacts with device `AsyncStorage` to automate user re-logins on app launch.
3. **`navigation/`**:
   Enforces secure routing. Unauthenticated users are directed to the authentication stack. Logged-in users are dynamically routed to their specific role screens (Patient bottom tabs, Doctor bottom tabs, or Admin screens).
4. **`screens/`**:
   View controllers displaying interactive layouts, handling user actions, and listing data from APIs.
5. **`services/`**:
   The networking client. Configures Axios with interceptors to automatically append `Authorization: Bearer <token>` requests and convert network errors into human-readable strings.
