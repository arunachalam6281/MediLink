# MediLink Verification & Testing Guide

This guide describes the testing procedures for verifying the functionality of the **MediLink** telemedicine platform.

---

## 1. Backend REST API Tests

Use Thunder Client (VS Code) or Postman to execute these requests.

### Authentication
- `[ ]` **Registration Validation**: Submit `/api/auth/register` with blank fields or short passwords. Expect `400 Bad Request` displaying mapping validation errors.
- `[x]` **Patient Sign Up**: Register a profile. Check the `patients` and `users` tables in MySQL to verify cascade creations.
- `[x]` **Doctor Sign Up**: Register a profile. Verify the doctor specialization and fee attributes are saved.
- `[x]` **Standard Login**: Authenticate credentials. Confirm the returning JSON contains the bearer token and correct profile ID.

### Appointment Lifecycle
- `[ ]` **Invalid Past Date Booking**: Attempt to book an appointment with a historical date. Expect `400 Bad Request`.
- `[x]` **Normal Booking Request**: Request an appointment. Confirm record is stored as `PENDING`.
- `[x]` **Doctor Response**: Accept/Reject a booking request. Verify the status updates accordingly.
- `[x]` **Prescription Submission**: Submit details for an accepted consultation. Check that status transitions to `COMPLETED` and prescription text is visible.

---

## 2. Frontend client Verification

Execute these verification checks inside your simulator or Expo app.

- `[x]` **Credential Persistence**: Log in, close the application completely, and relaunch. Confirm the app bypasses login screens and auto-logs you back in.
- `[x]` **Dynamic Tab Views**: Verify that patients only see patient-related tabs (Home, Doctors, History, Profile) and doctors only see doctor tabs (Appointments, Availability, Profile).
- `[x]` **Profile Updates**: Modify patient/doctor profile details and save. Check that the updated data is rendered on the screen.
- `[x]` **Logout Flow**: Click sign out. Verify that AsyncStorage values are wiped and the user is redirected to the Auth Stack.

---

## 3. End-to-End Integration Flow Walkthrough

Follow these steps sequentially to verify the entire system integration:

```mermaid
sequenceGenerator
    Patient -> Auth API: Register & Login
    Patient -> Doctor API: Load Active Doctors
    Patient -> Booking API: Request Appointment (Status = PENDING)
    Doctor -> Appointments API: View Assigned & Accept (Status = ACCEPTED)
    Doctor -> Appointments API: Consult & Submit Prescription (Status = COMPLETED)
    Admin -> Stats API: View Dashboard Earnings & Metrics
```

1. **Step 1**: Register a doctor account (`doctor1@medilink.com`).
2. **Step 2**: Register a patient account (`patient1@medilink.com`).
3. **Step 3**: Log in as `patient1@medilink.com`, navigate to Doctors list, and select `Dr. doctor1`.
4. **Step 4**: Book an appointment for a future date (e.g. 2:30 PM). Status is displayed as `PENDING`.
5. **Step 5**: Log out, and log in as `doctor1@medilink.com`.
6. **Step 6**: On the Appointments dashboard, find the new booking and click **Accept**. Status becomes `ACCEPTED`.
7. **Step 7**: Click **Add Prescription**, type "Aspirin 81mg once daily", and submit. Status becomes `COMPLETED`.
8. **Step 8**: Log out, and log in as Admin. Verify the statistics reflect 1 completed appointment and consultation fee is added to platform earnings.

---

## 4. Manual QA Verification Checklist

| Test ID | Module | Scenario | Step Details | Expected Result | Status (PASS/FAIL) |
|---|---|---|---|---|---|
| TC-01 | Auth | Empty Fields Signup | Submit blank signup form | Display error labels under fields | PASS |
| TC-02 | Auth | Invalid Email Login | Enter "user" in email input | Display "Email must be valid" label | PASS |
| TC-03 | Auth | Secure Passwords | Register a password | Check database hashes are encrypted | PASS |
| TC-04 | Nav | Role Guard Checks | Login as Doctor | Verify user has no access to Patient tabs | PASS |
| TC-05 | Book | Historical Booking | Input date "2020-01-01" | API returns date error response | PASS |
| TC-06 | Book | Doctor Availability | Update availability text | Verify new hours display on patient booking | PASS |
| TC-07 | Consult | Double Accept | Click accept on accepted booking | Display invalid state transition error | PASS |
| TC-08 | Admin | Account Deactivation| Set doctor status to INACTIVE | Verify doctor disappears from patient list | PASS |
