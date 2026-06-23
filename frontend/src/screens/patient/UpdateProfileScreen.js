import React, { useState } from 'react';
import { StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import patientService from '../../services/patientService';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES } from '../../theme/theme';

export default function UpdateProfileScreen({ route, navigation }) {
  const { profile } = route.params;

  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone || '');
  const [dateOfBirth, setDateOfBirth] = useState(profile.dateOfBirth || '');
  const [gender, setGender] = useState(profile.gender || '');
  const [bloodGroup, setBloodGroup] = useState(profile.bloodGroup || '');
  const [emergencyContact, setEmergencyContact] = useState(profile.emergencyContact || '');
  const [medicalHistory, setMedicalHistory] = useState(profile.medicalHistory || '');

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!fullName) tempErrors.fullName = 'Full name is required';
    
    if (dateOfBirth && !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
      tempErrors.dateOfBirth = 'Date of birth must be formatted as YYYY-MM-DD';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleUpdate = async () => {
    if (!validate()) return;
    setApiError('');
    setSubmitting(true);

    const payload = {
      id: profile.id,
      userId: profile.userId,
      email: profile.email, // Read only
      fullName,
      phone,
      dateOfBirth: dateOfBirth ? dateOfBirth : null,
      gender,
      bloodGroup,
      emergencyContact,
      medicalHistory
    };

    try {
      await patientService.updateProfile(profile.id, payload);
      Alert.alert('Success', 'Profile updated successfully!');
      navigation.goBack();
    } catch (err) {
      setApiError(err.formattedMessage || 'Failed to update profile details.');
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
        <ErrorMessage message={apiError} />

        <CustomInput
          label="Full Name *"
          placeholder="enter your full name"
          value={fullName}
          onChangeText={(text) => { setFullName(text); setErrors({ ...errors, fullName: '' }); }}
          error={errors.fullName}
        />

        <CustomInput
          label="Phone Number"
          placeholder="e.g. +123456789"
          value={phone}
          onChangeText={setPhone}
        />

        <CustomInput
          label="Date of Birth"
          placeholder="YYYY-MM-DD"
          value={dateOfBirth}
          onChangeText={(text) => { setDateOfBirth(text); setErrors({ ...errors, dateOfBirth: '' }); }}
          error={errors.dateOfBirth}
        />

        <CustomInput
          label="Gender"
          placeholder="e.g. MALE, FEMALE, or OTHER"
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
          label="Emergency Contact"
          placeholder="Jane Doe +123456"
          value={emergencyContact}
          onChangeText={setEmergencyContact}
        />

        <CustomInput
          label="Medical History Summary"
          placeholder="Chronic conditions, allergies, past operations..."
          value={medicalHistory}
          onChangeText={setMedicalHistory}
          multiline
          numberOfLines={4}
        />

        <CustomButton
          title="Save Changes"
          onPress={handleUpdate}
          loading={submitting}
          style={styles.saveBtn}
        />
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
    padding: SPACING.md,
    paddingBottom: SPACING.xl
  },
  saveBtn: {
    marginTop: SPACING.lg
  }
});
