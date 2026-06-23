import React, { useState } from 'react';
import { StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import doctorService from '../../services/doctorService';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING } from '../../theme/theme';

export default function UpdateDoctorProfileScreen({ route, navigation }) {
  const { profile } = route.params;

  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone || '');
  const [specialization, setSpecialization] = useState(profile.specialization);
  const [experienceYears, setExperienceYears] = useState(profile.experienceYears?.toString() || '');
  const [consultationFee, setConsultationFee] = useState(profile.consultationFee.toString());
  const [availabilityHours, setAvailabilityHours] = useState(profile.availabilityHours || '');

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!fullName) tempErrors.fullName = 'Full name is required';
    if (!specialization) tempErrors.specialization = 'Specialization is required';
    if (!consultationFee) tempErrors.consultationFee = 'Consultation fee is required';
    else if (isNaN(consultationFee) || parseFloat(consultationFee) < 0) {
      tempErrors.consultationFee = 'Consultation fee must be a valid positive number';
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
      specialization,
      experienceYears: experienceYears ? parseInt(experienceYears) : null,
      consultationFee: parseFloat(consultationFee),
      availabilityHours,
      status: profile.status
    };

    try {
      await doctorService.updateProfile(profile.id, payload);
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
          placeholder="Dr. John Doe"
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
          label="Specialization *"
          placeholder="e.g. Cardiology"
          value={specialization}
          onChangeText={(text) => { setSpecialization(text); setErrors({ ...errors, specialization: '' }); }}
          error={errors.specialization}
        />

        <CustomInput
          label="Consultation Fee ($) *"
          placeholder="e.g. 150.00"
          value={consultationFee}
          onChangeText={(text) => { setConsultationFee(text); setErrors({ ...errors, consultationFee: '' }); }}
          keyboardType="numeric"
          error={errors.consultationFee}
        />

        <CustomInput
          label="Experience (Years)"
          placeholder="e.g. 10"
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
