import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../theme/theme';

export default function DoctorCard({ doctor, onBookPress }) {
  const {
    fullName,
    specialization,
    experienceYears,
    consultationFee,
    availabilityHours
  } = doctor;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.avatar}>👨‍⚕️</Text>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>Dr. {fullName}</Text>
          <Text style={styles.spec}>{specialization}</Text>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>💼 Experience:</Text>
          <Text style={styles.value}>{experienceYears} Years</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>💵 Consultation Fee:</Text>
          <Text style={styles.value}>${consultationFee}</Text>
        </View>
        {availabilityHours && (
          <View style={styles.detailRow}>
            <Text style={styles.label}>⏰ Availability:</Text>
            <Text style={styles.value} numberOfLines={1}>{availabilityHours}</Text>
          </View>
        )}
      </View>

      {onBookPress && (
        <CustomButton
          title="Book Appointment"
          onPress={onBookPress}
          style={styles.button}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
    marginHorizontal: SPACING.md,
    ...SHADOWS.sm
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatar: {
    fontSize: 40,
    marginRight: SPACING.md
  },
  headerInfo: {
    flex: 1
  },
  name: {
    fontSize: FONT_SIZES.md + 1,
    fontWeight: 'bold',
    color: COLORS.text
  },
  spec: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm
  },
  details: {
    marginBottom: SPACING.xs
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '500'
  },
  button: {
    marginTop: SPACING.sm,
    height: 40
  }
});
