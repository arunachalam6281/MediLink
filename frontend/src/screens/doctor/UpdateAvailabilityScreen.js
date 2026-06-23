import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function UpdateAvailabilityScreen() {
  const { profileId } = useContext(AuthContext);
  const [availabilityHours, setAvailabilityHours] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profileId) {
      fetchAvailability();
    }
  }, [profileId]);

  const fetchAvailability = async () => {
    try {
      setError('');
      const data = await doctorService.getProfile(profileId);
      setAvailabilityHours(data.availabilityHours || '');
    } catch (err) {
      setError(err.formattedMessage || 'Failed to load availability hours.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!availabilityHours.trim()) {
      Alert.alert('Error', 'Availability hours text is required.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await doctorService.updateAvailability(profileId, availabilityHours);
      Alert.alert('Success', 'Availability hours updated successfully!');
    } catch (err) {
      setError(err.formattedMessage || 'Failed to update availability.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Update Availability</Text>
        <Text style={styles.subtitle}>Specify the times you are available to consult patients. E.g. "Mon-Fri 09:00-12:00, 14:00-17:00"</Text>

        <ErrorMessage message={error} />

        <CustomInput
          label="Consultation Hours"
          placeholder="e.g. Mon-Fri 09:00-17:00"
          value={availabilityHours}
          onChangeText={setAvailabilityHours}
          multiline
          numberOfLines={3}
        />

        <CustomButton
          title="Save Availability"
          onPress={handleSave}
          loading={submitting}
          style={styles.saveBtn}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollContainer: {
    padding: SPACING.md
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.sm
  },
  title: {
    fontSize: FONT_SIZES.md + 1,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs
  },
  subtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 18
  },
  saveBtn: {
    marginTop: SPACING.md
  }
});
