# 🏥 MediLink

MediLink is a full-stack healthcare appointment booking platform that connects patients and doctors through a secure mobile application.

Patients can search for doctors, book appointments, and view prescriptions. Doctors can manage appointments, update availability, and provide prescriptions. Administrators can manage users and monitor the platform.

---

## 🚀 Features

### 👨‍⚕️ Patient Features

* User Registration & Login
* Secure JWT Authentication
* View and Update Profile
* Search Available Doctors
* Book Appointments
* View Appointment History
* View Prescriptions

### 🩺 Doctor Features

* Doctor Registration & Login
* Manage Professional Profile
* Update Availability
* Accept or Reject Appointments
* Add Prescriptions
* View Consultation History

### 👨‍💼 Admin Features

* Manage Doctors
* Manage Patients
* View All Appointments
* Monitor Platform Statistics

---

## 🛠️ Technology Stack

### Frontend

* React Native
* Expo
* React Navigation
* Axios
* AsyncStorage

### Backend

* Java 17
* Spring Boot
* Spring Security
* JWT Authentication
* JPA / Hibernate

### Database

* MySQL

### Tools

* Maven
* Git
* GitHub
* Postman

---

## 📂 Project Structure

```text
MediLink
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   ├── dto
│   └── security
│
├── frontend
│   ├── screens
│   ├── navigation
│   ├── context
│   ├── services
│   ├── components
│   └── theme
│
└── README.md
```

---

## 🔐 Authentication

* JWT Token Based Authentication
* Role Based Access Control (RBAC)
* Secure Password Encryption using BCrypt

Roles:

* PATIENT
* DOCTOR
* ADMIN

---

## ⚙️ Backend Setup

### Prerequisites

* Java 17+
* Maven
* MySQL

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/MediLink.git
```

### 2. Navigate to Backend

```bash
cd backend
```

### 3. Configure Database

Update `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/medilink
spring.datasource.username=root
spring.datasource.password=your_password
```

### 4. Run Backend

```bash
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

---

## 📱 Frontend Setup

### Prerequisites

* Node.js
* Expo CLI

### 1. Navigate to Frontend

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Application

```bash
npm start
```

or

```bash
npx expo start
```

### 4. Run on Device

* Scan QR code using Expo Go app
* Or run Android Emulator

---

## 📸 Application Screenshots

### Authentication

<p align="center">
  <img src="screenshots/Login Page.png" width="250"/>
  <img src="screenshots/Patient Registration.png" width="250"/>
  <img src="screenshots/Doctor Registration.png" width="250"/>
</p>

### Patient Module

<p align="center">
  <img src="screenshots/Patient Dashboard.png" width="250"/>
  <img src="screenshots/Patient Profile.png" width="250"/>
  <img src="screenshots/Appointment Booking.png" width="250"/>
</p>

### Doctor Module

<p align="center">
  <img src="screenshots/Doctor Dashboard.png" width="250"/>
  <img src="screenshots/Doctor Profile.png" width="250"/>
</p>

---

## 📌 API Highlights

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Doctors

```http
GET /api/doctors
GET /api/doctors/{id}
PUT /api/doctors/{id}
```

### Appointments

```http
POST /api/appointments
GET /api/appointments/{id}
PUT /api/appointments/{id}/cancel
```

---

## 🎯 Future Enhancements

* Video Consultation
* Online Payment Integration
* Push Notifications
* Medical Report Upload
* AI Health Assistant
* Multi-language Support

---

## 👨‍💻 Author

**Arunachalam R R**

Software Engineering Student

GitHub: https://github.com/arunachalam6281

---

## ⭐ Project Outcome

MediLink demonstrates full-stack development skills including:

* REST API Development
* Spring Security & JWT
* Database Design
* React Native Mobile Development
* State Management
* Role-Based Authorization
* Frontend–Backend Integration
