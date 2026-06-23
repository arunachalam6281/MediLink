# MediLink Production Deployment Guide

This document details the configuration and commands necessary to deploy the **MediLink** telemedicine platform to production.

---

## 1. Database Deployment (MySQL)

We recommend using a hosted MySQL service like AWS RDS, GCP Cloud SQL, or a managed Railway database instance.

### SQL Setup Commands
1. Connect to your MySQL database manager.
2. Initialize the database schema:
   ```sql
   CREATE DATABASE medilink_db;
   ```
3. Set up the schema tables and default roles using the queries defined in [schema.sql](file:///s:/MediLink/backend/src/main/resources/db/schema.sql). 

---

## 2. Backend Deployment

### Environment Variables
Configure these variables in your deployment environment to override default settings safely without altering resource code files:

| Environment Variable | Description | Example Value |
|---|---|---|
| `SPRING_DATASOURCE_URL` | JDBC MySQL connection URL | `jdbc:mysql://host:3306/medilink_db` |
| `SPRING_DATASOURCE_USERNAME` | Database user login | `admin` |
| `SPRING_DATASOURCE_PASSWORD` | Database user password | `securePassword123` |
| `MEDILINK_JWT_SECRET` | 256-bit hexadecimal string | `a5f2...c839` |
| `SPRING_JPA_HIBERNATE_DDL_AUTO` | Hibernate schema creation | `none` (use `update` for dev) |

---

### Docker Container Deployment
1. Create a `Dockerfile` in the `/backend` directory:
   ```dockerfile
   FROM maven:3.8.5-openjdk-17 AS build
   WORKDIR /app
   COPY . .
   RUN mvn clean package -DskipTests

   FROM openjdk:17-jdk-slim
   WORKDIR /app
   COPY --from=build /app/target/backend-0.0.1-SNAPSHOT.jar app.jar
   EXPOSE 8080
   ENTRYPOINT ["java", "-jar", "app.jar"]
   ```

2. Build and launch the container image:
   ```bash
   docker build -t medilink-backend:latest .
   docker run -d -p 8080:8080 \
     -e SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/medilink_db \
     -e SPRING_DATASOURCE_USERNAME=root \
     -e SPRING_DATASOURCE_PASSWORD=root_password \
     -e MEDILINK_JWT_SECRET=superSecret256BitHexadecimalKeyHere \
     medilink-backend:latest
   ```

---

### Railway PaaS Deployment
1. Sign up on **Railway.app** and link your GitHub account.
2. Select **+ New Project** ➡️ **Provision MySQL**.
3. Select **+ New Service** ➡️ **Deploy from GitHub repo** ➡️ Select `MediLink`.
4. Define the root directory or configure variables under **Variables**:
   - `SPRING_DATASOURCE_URL` = `jdbc:mysql://${{MYSQLHOST}}:${{MYSQLPORT}}/${{MYSQLDATABASE}}`
   - `SPRING_DATASOURCE_USERNAME` = `${{MYSQLUSER}}`
   - `SPRING_DATASOURCE_PASSWORD` = `${{MYSQLPASSWORD}}`
   - `MEDILINK_JWT_SECRET` = `5367566B59703373367639792F423F4528482B4D6251655468576D5A71347437`
5. Railway detects the Maven setup, compiles packages using its native Java buildpacks, and launches the container endpoint.

---

## 3. Frontend Deployment (React Native / Expo)

During production builds, update your Axios client configuration ([api.js](file:///s:/MediLink/frontend/src/services/api.js)) to point to your live backend domain:
```javascript
const API_BASE_URL = 'https://medilink-backend-production.up.railway.app';
```

---

### Expo Application Services (EAS) APK Build
For testing on physical Android devices without launching local metro bundlers:

1. Install EAS CLI globally:
   ```bash
   npm install -g eas-cli
   ```
2. Log into your Expo developer dashboard:
   ```bash
   eas login
   ```
3. Initialize the build parameters configuration:
   ```bash
   eas build:configure
   ```
4. Configure `eas.json` for preview builds (generating an `.apk` file instead of an app bundle `.aab`):
   ```json
   {
     "cli": {
       "version": ">= 9.0.0"
     },
     "build": {
       "development": {
         "developmentClient": true,
         "distribution": "internal"
       },
       "preview": {
         "android": {
           "buildType": "apk"
         }
       },
       "production": {}
     }
   }
   ```
5. Trigger the build:
   ```bash
   eas build --platform android --profile preview
   ```
6. The CLI will queue your task in the cloud, build the bundle, and return a shareable download URL to install the app on your phone.
