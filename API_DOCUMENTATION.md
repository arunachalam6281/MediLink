# MediLink REST API Documentation

Base Endpoint: `http://localhost:8080`
Content-Type: `application/json`

---

## Authentication & Security

All protected endpoints require the client to supply a JWT Bearer token in the request header:
`Authorization: Bearer <JWT_TOKEN>`

### 1. Register User (Patient/Doctor)
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Auth Required**: No
- **Request Body (`RegisterDto`)**:
```json
{
  "email": "doctor@medilink.com",
  "password": "strongPassword123",
  "fullName": "Dr. John Doe",
  "phone": "+1234567890",
  "role": "DOCTOR",
  "specialization": "Cardiology",
  "experienceYears": 10,
  "consultationFee": 150.00,
  "availabilityHours": "Mon-Fri 09:00-17:00"
}
```
- **Response (`201 Created`)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJkb2N0b3JAbWVkaWxpbmsuY29tIiwiaWF0IjoxNzg...",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "email": "doctor@medilink.com",
    "fullName": "Dr. John Doe",
    "phone": "+1234567890",
    "role": "ROLE_DOCTOR"
  },
  "profileId": 1
}
```

### 2. Login User
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Auth Required**: No
- **Request Body (`LoginDto`)**:
```json
{
  "email": "doctor@medilink.com",
  "password": "strongPassword123"
}
```
- **Response (`200 OK`)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJkb2N0b3JAbWVkaWxpbmsuY29tIiwiaWF0IjoxNzg...",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "email": "doctor@medilink.com",
    "fullName": "Dr. John Doe",
    "phone": "+1234567890",
    "role": "ROLE_DOCTOR"
  },
  "profileId": 1
}
```

---

## Patient Endpoints

### 1. Get Patient Profile by ID
- **URL**: `/api/patients/{id}`
- **Method**: `GET`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Response (`200 OK`)**:
```json
{
  "id": 1,
  "userId": 2,
  "email": "patient@medilink.com",
  "fullName": "Alice Smith",
  "phone": "555-0199",
  "dateOfBirth": "1994-04-12",
  "gender": "FEMALE",
  "bloodGroup": "O+",
  "medicalHistory": "None",
  "emergencyContact": "Bob Smith 555-0198"
}
```

### 2. Update Patient Profile
- **URL**: `/api/patients/{id}`
- **Method**: `PUT`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Request Body (`PatientProfileDto`)**:
```json
{
  "fullName": "Alice R. Smith",
  "phone": "555-0199",
  "dateOfBirth": "1994-04-12",
  "gender": "FEMALE",
  "bloodGroup": "O+",
  "emergencyContact": "Bob Smith 555-0198",
  "medicalHistory": "Allergic to Penicillin"
}
```
- **Response (`200 OK`)**: Updated `PatientProfileDto` object.

### 3. Get Appointment History
- **URL**: `/api/patients/{id}/appointments`
- **Method**: `GET`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Response (`200 OK`)**:
```json
[
  {
    "id": 1,
    "patientId": 1,
    "patientName": "Alice Smith",
    "patientEmail": "patient@medilink.com",
    "patientPhone": "555-0199",
    "doctorId": 1,
    "doctorName": "Dr. John Doe",
    "doctorEmail": "doctor@medilink.com",
    "doctorSpecialization": "Cardiology",
    "doctorConsultationFee": 150.00,
    "appointmentDate": "2026-07-20T10:30:00",
    "status": "COMPLETED",
    "symptoms": "Low fever",
    "prescription": "Paracetamol 500mg as needed.",
    "createdAt": "2026-06-23T10:30:00",
    "updatedAt": "2026-06-23T10:45:00"
  }
]
```

---

## Doctor Endpoints

### 1. List Active Doctors
- **URL**: `/api/doctors`
- **Method**: `GET`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Response (`200 OK`)**: Array of `DoctorProfileDto` where status = `ACTIVE`.

### 2. Update Availability Hours
- **URL**: `/api/doctors/{id}/availability`
- **Method**: `PUT`
- **Auth Required**: Yes (`ROLE_DOCTOR`, `ROLE_ADMIN`)
- **Request Body (`UpdateAvailabilityDto`)**:
```json
{
  "availabilityHours": "Mon-Fri 08:00-14:00"
}
```
- **Response (`200 OK`)**: Updated `DoctorProfileDto` object.

### 3. Accept / Reject Appointment
- **URL**: `/api/doctors/appointments/{appointmentId}/accept` or `/api/doctors/appointments/{appointmentId}/reject`
- **Method**: `PATCH`
- **Auth Required**: Yes (`ROLE_DOCTOR`, `ROLE_ADMIN`)
- **Response (`200 OK`)**: `AppointmentDto` showing status as `ACCEPTED` or `REJECTED`.

---

## Appointment Endpoints

### 1. Book Appointment
- **URL**: `/api/appointments`
- **Method**: `POST`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Request Body (`BookAppointmentDto`)**:
```json
{
  "patientId": 1,
  "doctorId": 1,
  "appointmentDate": "2026-07-20T10:30:00",
  "symptoms": "Low fever"
}
```
- **Response (`211 Created`)**: Mapped `AppointmentDto` object with status `PENDING`.

### 2. Reschedule Appointment
- **URL**: `/api/appointments/{id}/reschedule`
- **Method**: `PUT`
- **Auth Required**: Yes (`ROLE_PATIENT`, `ROLE_ADMIN`)
- **Request Body (`RescheduleAppointmentDto`)**:
```json
{
  "newAppointmentDate": "2026-07-25T11:00:00"
}
```
- **Response (`200 OK`)**: Updated `AppointmentDto` resetting status to `PENDING`.

### 3. Add Prescription & Complete
- **URL**: `/api/appointments/{id}/prescription`
- **Method**: `PUT`
- **Auth Required**: Yes (`ROLE_DOCTOR`, `ROLE_ADMIN`)
- **Request Body**:
```json
{
  "prescription": "Paracetamol 500mg 3 times a day."
}
```
- **Response (`200 OK`)**: Mapped `AppointmentDto` showing status `COMPLETED`.

---

## Admin Endpoints (Requires `ROLE_ADMIN`)

### 1. Fetch Dashboard Stats
- **URL**: `/api/admin/dashboard/stats`
- **Method**: `GET`
- **Response (`200 OK`)**:
```json
{
  "totalDoctors": 5,
  "totalPatients": 20,
  "totalAppointments": 50,
  "pendingAppointments": 10,
  "acceptedAppointments": 15,
  "completedAppointments": 20,
  "cancelledAppointments": 5,
  "totalEarnings": 3000.00
}
```

### 2. Toggle Doctor Status
- **URL**: `/api/admin/doctors/{id}/status?status=INACTIVE`
- **Method**: `PUT`
- **Response (`200 OK`)**: Doctor details displaying status `INACTIVE`.

---

## Global Exception Payload Schemas

### 1. Resource Not Found (404)
```json
{
  "timestamp": "2026-06-23T11:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Patient profile not found for ID: 99",
  "path": "uri=/api/patients/99"
}
```

### 2. Input Validation Failure (400)
```json
{
  "timestamp": "2026-06-23T11:00:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Input validation failed. See validationErrors for details.",
  "path": "uri=/api/auth/register",
  "validationErrors": {
    "email": "Email must be valid",
    "password": "Password must be at least 6 characters"
  }
}
```
