# MediLink - Full-Stack Telemedicine Mobile Application

MediLink is a production-ready, full-stack telemedicine platform designed to connect patients with specialized doctors. The project features a REST API backend built on Spring Boot 3, Spring Security, JWT, JPA, and MySQL, alongside a cross-platform mobile frontend developed in React Native (Expo).

---

## Technical Architecture

```
                 +-----------------------------------------+
                 |            React Native (Expo)          |
                 |               Mobile Client             |
                 +--------------------+--------------------+
                                      |
                                      | HTTP REST / JSON
                                      | (JWT in Header)
                                      v
                 +--------------------+--------------------+
                 |            Spring Boot 3 REST           |
                 |               API Service               |
                 +--------------------+--------------------+
                                      |
                                      | JPA / Hibernate
                                      v
                 +--------------------+--------------------+
                 |                  MySQL                  |
                 |                 Database                |
                 +-----------------------------------------+
```

---

## Key Features

- **Dynamic Role-Based Navigation**: RootNavigator automatically mounts specific portal tabs based on whether the logged-in credentials belong to a Patient, a Doctor, or an Administrator.
- **Secure Authentication**: Stateless session security using JWT. Passwords are encrypted on register using the BCrypt hashing algorithm.
- **Patient Module**: View/update profiles, search active medical practitioners, request appointments, and view complete history records.
- **Doctor Portal**: Manage consultation requests (accept or reject), set available consultation hours, and prescribe diagnoses (marking appointments as completed).
- **Admin Control Center**: Monitor enrolled patients, view registered doctors, manage account locks, and view metrics (earnings, count summaries).
- **Global Error Handler**: Converts validations (`@Valid`) and resource errors into uniform JSON messages.

---

## Technologies Used

### Backend
- **Core**: Java 17, Spring Boot 3.3.0
- **Security**: Spring Security, JWT (jjwt), BCrypt
- **Database Access**: Spring Data JPA, Hibernate, MySQL Connector
- **Tooling**: Maven, Lombok, Jakarta Validation

### Frontend
- **Framework**: React Native, Expo v51.0.0
- **Routing**: React Navigation (Stack, Bottom Tabs)
- **HTTP Client**: Axios (incorporating request & response interceptors)
- **Local Storage**: AsyncStorage

---

## Relational Database Schema Design

```
    +---------------+
    |     roles     |
    +---------------+
    | id (PK)       |<---------------+
    | name (Unique) |                | Many-to-One
    +---------------+                |
                                     |
    +---------------+        +-------+-------+
    |   patients    |        |     users     |
    +---------------+        +---------------+
    | id (PK)       |        | id (PK)       |
    | user_id (FK)  |=======>| email (Unique)|
    | dob           | 1-to-1 | password      |
    | gender        |        | full_name     |
    | blood_group   |        | phone         |
    | history (text)|        | role_id (FK)  |
    | emergency     |        +---------------+
    +-------+-------+                ^
            |                        | 1-to-1
            | One-to-Many            |
            v                        |
    +-------+-------+        +-------+-------+
    | appointments  |        |    doctors    |
    +---------------+        +---------------+
    | id (PK)       |        | id (PK)       |
    | patient_id(FK)|        | user_id (FK)  |======+
    | doctor_id (FK)|<=======| specialization|      |
    | date          |        | fee           |      | One-to-Many
    | status        |        | experience    |      |
    | symptoms      |        | availability  |      |
    | prescription  |        | status        |      |
    +---------------+        +---------------+      |
            ^                                       |
            +---------------------------------------+
```

---

## REST API Overview

For complete details, see [API_DOCUMENTATION.md](file:///s:/MediLink/API_DOCUMENTATION.md).

| Base Route | Method | Access Role | Description |
|---|---|---|---|
| `/api/auth/register` | `POST` | PermitAll | Register new Patient or Doctor accounts |
| `/api/auth/login` | `POST` | PermitAll | Authenticate user and return JWT |
| `/api/patients/{id}` | `GET` / `PUT` | PATIENT, ADMIN | View and update patient profile details |
| `/api/doctors` | `GET` | PATIENT, ADMIN | List active doctors for booking |
| `/api/doctors/{id}/availability` | `PUT` | DOCTOR, ADMIN | Update doctor availability hours |
| `/api/appointments` | `POST` | PATIENT, ADMIN | Book a new consultation request |
| `/api/appointments/{id}/prescription` | `PUT` | DOCTOR, ADMIN | Submit prescription and complete appointment |
| `/api/admin/dashboard/stats` | `GET` | ADMIN | View dashboard financial and count metrics |

---

## Installation & Running Instructions

### Prerequisites
- Java JDK 17
- Node.js (v18+)
- MySQL Server

### Step 1: Clone the repository
```bash
git clone https://github.com/yourusername/medilink.git
cd medilink
```

### Step 2: Database Setup
1. Log in to MySQL command prompt or Workbench.
2. Initialize database:
   ```sql
   CREATE DATABASE medilink_db;
   ```
3. Default tables will be auto-generated by Hibernate. Standard roles (`ROLE_PATIENT`, `ROLE_DOCTOR`, `ROLE_ADMIN`) will seed automatically on start.

### Step 3: Run Spring Boot Backend
1. Edit configurations in [application.properties](file:///s:/MediLink/backend/src/main/resources/application.properties) if database logins vary.
2. Navigate to backend directory and compile packages:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. Backend service launches on port `8080`.

### Step 4: Run Mobile Frontend
1. Navigate to frontend folder and install dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
2. Launch the Metro bundler:
   ```bash
   npm run start
   ```
3. Open simulator (press `a` for Android, `i` for iOS) or scan the QR code using the Expo Go mobile client.

---

## Deployment Summary
For detailed instructions, see [DEPLOYMENT_GUIDE.md](file:///s:/MediLink/DEPLOYMENT_GUIDE.md).
- **Backend**: Containerize using Docker and host on Railway, AWS, or Render.
- **Frontend**: Package into an `.apk` file using Expo Application Services (EAS).

---

## Future Enhancements
- **Video Consultations**: Integrate WebRTC APIs to enable real-time video calls inside the app.
- **Chat Engine**: Enable text messaging between doctors and patients using WebSockets.
- **Stripe Payments**: Process consultation fee transactions securely before booking confirmations.

---

## Screenshots Placeholder
Below are typical workflows for the MediLink application:

```
+---------------------------+       +---------------------------+
|      Patient Portal       |       |      Doctor Dashboard     |
+---------------------------+       +---------------------------+
| Welcome, Alice            |       | Dr. John Doe (Cardiology) |
|                           |       |                           |
| Upcoming Consultation:    |       | Pending Requests:         |
| Dr. John Doe (10:30 AM)   |       | - Alice Smith  [Accept]   |
|                           |       |                [Reject]   |
| [Find Doctor] [History]   |       |                           |
+---------------------------+       +---------------------------+
```

---

## Author
**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
