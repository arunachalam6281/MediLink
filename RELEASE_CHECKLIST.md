# MediLink Pre-Release Verification Checklist

Run through these verification checks before publishing the repository publicly.

---

## 1. Code Quality & Standards
- `[ ]` **Build Status**: Run `mvn clean compile` in `/backend` to guarantee 0 compile warnings or failures.
- `[ ]` **Lombok Status**: Confirm all `@Data` getters and setters are generated during target builds.
- `[ ]` **Warnings Review**: Ensure there are no unused import warnings or raw type warnings in Java files.

---

## 2. Documentation Validity
- `[ ]` **README.md**: Present in the root directory and contains installation steps.
- `[ ]` **PROJECT_STRUCTURE.md**: All directory paths align with current files.
- `[ ]` **API_DOCUMENTATION.md**: All endpoints, request DTOs, and response DTOs are documented.
- `[ ]` **DEPLOYMENT_GUIDE.md**: Environmental variable names match Spring configurations exactly.
- `[ ]` **TESTING_GUIDE.md**: Test cases verify standard user signup and consultation flows.

---

## 3. Security Hardening
- `[ ]` **Credential Leakage**: Verify no passwords or keys are hardcoded in the codebase.
- `[ ]` **JWT Secret Key**: Set to pull from environment variables (`MEDILINK_JWT_SECRET`) instead of static configurations in application.properties.
- `[ ]` **Password Encryption**: All password write pathways (`AuthServiceImpl.java`) run through the `passwordEncoder`.
- `[ ]` **Cors Protection**: Verify origin mapping is configured for deployment endpoints.
- `[ ]` **Role Guards**: Verify Spring Security restricts admin endpoints (`/api/admin/**`) strictly to the `ROLE_ADMIN` authority.

---

## 4. Mobile Client Integrations
- `[ ]` **Axios BASE_URL**: Points to the live backend server URL (in production mode) rather than localhost.
- `[ ]` **Auto-Login Check**: AsyncStorage successfully caches JWT tokens and profile IDs, checking authentication status on launch.
- `[ ]` **Error Message Handling**: Network request failures or bad parameters are parsed correctly, showing text banners.

---

## 5. Repository Integrity
- `[ ]` **.gitignore active**: Ensure no `node_modules`, `.expo`, `target`, or secret environment properties are tracked by git.
- `[ ]` **MIT LICENSE**: Present in root folder.
