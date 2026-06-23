import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES } from '../../theme/theme';

export default function RegisterScreen({ navigation }) {
  // General Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('PATIENT'); // 'PATIENT' or 'DOCTOR'

  // Patient Specific
  const [dateOfBirth, setDateOfBirth] = useState(''); // YYYY-MM-DD
  const [gender, setGender] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');

  // Doctor Specific
  const [specialization, setSpecialization] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [availabilityHours, setAvailabilityHours] = useState('');

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useContext(AuthContext);

  const validate = () => {
    const tempErrors = {};
    if (!email) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Email is invalid';

    if (!password) tempErrors.password = 'Password is required';
    else if (password.length < 6) tempErrors.password = 'Password must be at least 6 characters';

    if (!fullName) tempErrors.fullName = 'Full name is required';

    if (role === 'DOCTOR') {
      if (!specialization) tempErrors.specialization = 'Specialization is required';
      if (!consultationFee) tempErrors.consultationFee = 'Consultation fee is required';
      else if (isNaN(consultationFee) || parseFloat(consultationFee) < 0) {
        tempErrors.consultationFee = 'Consultation fee must be a valid positive number';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setApiError('');
    setSubmitting(true);

    const payload = {
      email,
      password,
      fullName,
      phone,
      role,
      // Patient specifics (ignored if doctor on backend)
      dateOfBirth: dateOfBirth ? dateOfBirth : null,
      gender,
      bloodGroup,
      medicalHistory,
      emergencyContact,
      // Doctor specifics (ignored if patient on backend)
      specialization,
      experienceYears: experienceYears ? parseInt(experienceYears) : null,
      consultationFee: consultationFee ? parseFloat(consultationFee) : null,
      availabilityHours
    };

    try {
      await register(payload);
    } catch (err) {
      setApiError(err.formattedMessage || 'Registration failed. Please check inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create Account</Text>

          <ErrorMessage message={apiError} />

          {/* Role selector */}
          <Text style={styles.sectionLabel}>Select Profile Type</Text>
          <View style={styles.roleContainer}>
            <TouchableOpacity
              style={[styles.roleButton, role === 'PATIENT' ? styles.roleButtonActive : null]}
              onPress={() => { setRole('PATIENT'); setErrors({}); }}
            >
              <Text style={[styles.roleText, role === 'PATIENT' ? styles.roleTextActive : null]}>Patient 👤</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.roleButton, role === 'DOCTOR' ? styles.roleButtonActive : null]}
              onPress={() => { setRole('DOCTOR'); setErrors({}); }}
            >
              <Text style={[styles.roleText, role === 'DOCTOR' ? styles.roleTextActive : null]}>Doctor 👨‍⚕️</Text>
            </TouchableOpacity>
          </View>

          {/* General Fields */}
          <CustomInput
            label="Full Name *"
            placeholder="John Doe"
            value={fullName}
            onChangeText={(text) => { setFullName(text); setErrors({ ...errors, fullName: '' }); }}
            error={errors.fullName}
          />

          <CustomInput
            label="Email Address *"
            placeholder="john@example.com"
            value={email}
            onChangeText={(text) => { setEmail(text); setErrors({ ...errors, email: '' }); }}
            keyboardType="email-address"
            error={errors.email}
          />

          <CustomInput
            label="Password *"
            placeholder="at least 6 characters"
            value={password}
            onChangeText={(text) => { setPassword(text); setErrors({ ...errors, password: '' }); }}
            secureTextEntry
            error={errors.password}
          />

          <CustomInput
            label="Phone Number"
            placeholder="+123456789"
            value={phone}
            onChangeText={setPhone}
          />

          {/* Dynamic Role-Based Fields */}
          {role === 'PATIENT' && (
            <View style={styles.extraContainer}>
              <Text style={styles.dividerLabel}>Patient Information (Optional)</Text>
              
              <CustomInput
                label="Date of Birth"
                placeholder="YYYY-MM-DD"
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
              />

              <CustomInput
                label="Gender"
                placeholder="MALE, FEMALE, or OTHER"
                value={gender}
                onChangeText={setGender}
              />

              <CustomInput
                label="Blood Group"
                placeholder="e.g. O+, A-"
                value={bloodGroup}
                onChangeText={setBloodGroup}
              />

              <CustomInput
                label="Emergency Contact Name / Phone"
                placeholder="Jane Doe +12345"
                value={emergencyContact}
                onChangeText={setEmergencyContact}
              />

              <CustomInput
                label="Medical History Summary"
                placeholder="Allergies, surgeries, chronic diseases..."
                value={medicalHistory}
                onChangeText={setMedicalHistory}
                multiline
                numberOfLines={3}
              />
            </View>
          )}

          {role === 'DOCTOR' && (
            <View style={styles.extraContainer}>
              <Text style={styles.dividerLabel}>Doctor Information</Text>

              <CustomInput
                label="Specialization *"
                placeholder="e.g. Cardiology, Pediatrics"
                value={specialization}
                onChangeText={(text) => { setSpecialization(text); setErrors({ ...errors, specialization: '' }); }}
                error={errors.specialization}
              />

              <CustomInput
                label="Consultation Fee ($) *"
                placeholder="100.00"
                value={consultationFee}
                onChangeText={(text) => { setConsultationFee(text); setErrors({ ...errors, consultationFee: '' }); }}
                keyboardType="numeric"
                error={errors.consultationFee}
              />

              <CustomInput
                label="Experience (Years)"
                placeholder="e.g. 5"
                value={experienceYears}
                onChangeText={setExperienceYears}
                keyboardType="numeric"
              />

              <CustomInput
                label="Availability Hours"
                placeholder="e.g. Mon-Fri 09:00-17:00"
                value={availabilityHours}
                onChangeText={setAvailabilityHours}
              />
            </View>
          )}

          <CustomButton
            title="Register"
            onPress={handleRegister}
            loading={submitting}
            style={styles.button}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollContainer: {
    flexGrow: 1,
    padding: SPACING.md
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    elevation: 3,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginVertical: SPACING.md
  },
  cardTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
    textAlign: 'center'
  },
  sectionLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md
  },
  roleButton: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    backgroundColor: '#f8f9fa'
  },
  roleButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.lightBlue
  },
  roleText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500'
  },
  roleTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold'
  },
  dividerLabel: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 4
  },
  extraContainer: {
    width: '100%'
  },
  button: {
    marginTop: SPACING.lg
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  },
  link: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: 'bold'
  }
});
