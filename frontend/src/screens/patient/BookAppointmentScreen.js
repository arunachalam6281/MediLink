import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import appointmentService from '../../services/appointmentService';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function BookAppointmentScreen({ route, navigation }) {
  const { doctor } = route.params;
  const { profileId } = useContext(AuthContext);

  const [date, setDate] = useState(''); // YYYY-MM-DD
  const [time, setTime] = useState(''); // HH:MM
  const [symptoms, setSymptoms] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!date) tempErrors.date = 'Date is required';
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      tempErrors.date = 'Date must be in YYYY-MM-DD format';
    }

    if (!time) tempErrors.time = 'Time is required';
    else if (!/^\d{2}:\d{2}$/.test(time)) {
      tempErrors.time = 'Time must be in 24h format (HH:MM)';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBook = async () => {
    if (!validate()) return;
    setApiError('');
    setSubmitting(true);

    // Combine date and time to ISO LocalDateTime format: YYYY-MM-DDTHH:MM:00
    const appointmentDate = `${date}T${time}:00`;

    const payload = {
      patientId: profileId,
      doctorId: doctor.id,
      appointmentDate,
      symptoms: symptoms ? symptoms : null
    };

    try {
      await appointmentService.bookAppointment(payload);
      Alert.alert('Success', `Appointment booked successfully with Dr. ${doctor.fullName}!`);
      // Go back to the doctor list
      navigation.popToTop();
    } catch (err) {
      setApiError(err.formattedMessage || 'Failed to book appointment. Please try again.');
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
        <View style={styles.doctorHeader}>
          <Text style={styles.avatar}>👨‍⚕️</Text>
          <View>
            <Text style={styles.docName}>Dr. {doctor.fullName}</Text>
            <Text style={styles.docSpec}>{doctor.specialization}</Text>
            <Text style={styles.docHours}>Availability: {doctor.availabilityHours || 'Not specified'}</Text>
            <Text style={styles.docFee}>Consultation Fee: ${doctor.consultationFee}</Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Consultation Details</Text>

          <ErrorMessage message={apiError} />

          <CustomInput
            label="Preferred Date (YYYY-MM-DD) *"
            placeholder="e.g. 2026-07-15"
            value={date}
            onChangeText={(text) => { setDate(text); setErrors({ ...errors, date: '' }); }}
            error={errors.date}
          />

          <CustomInput
            label="Preferred Time (HH:MM - 24 Hour) *"
            placeholder="e.g. 14:30"
            value={time}
            onChangeText={(text) => { setTime(text); setErrors({ ...errors, time: '' }); }}
            error={errors.time}
          />

          <CustomInput
            label="Describe Your Symptoms"
            placeholder="Describe any chest pains, fever, headache, duration..."
            value={symptoms}
            onChangeText={setSymptoms}
            multiline
            numberOfLines={4}
          />

          <CustomButton
            title="Confirm Booking"
            onPress={handleBook}
            loading={submitting}
            style={styles.bookBtn}
          />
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
    padding: SPACING.md,
    paddingBottom: SPACING.xl
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  avatar: {
    fontSize: 48,
    marginRight: SPACING.md
  },
  docName: {
    fontSize: FONT_SIZES.md + 1,
    fontWeight: 'bold',
    color: COLORS.text
  },
  docSpec: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginTop: 2
  },
  docHours: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  docFee: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
    color: COLORS.success,
    marginTop: 2
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.sm
  },
  formTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 4
  },
  bookBtn: {
    marginTop: SPACING.lg
  }
});
