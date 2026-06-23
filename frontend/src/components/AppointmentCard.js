import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../theme/theme';

export default function AppointmentCard({ appointment, role = 'PATIENT', children }) {
  const {
    id,
    appointmentDate,
    status,
    symptoms,
    prescription,
    doctorName,
    doctorSpecialization,
    patientName
  } = appointment;

  // Format date and time
  const formatDateTime = (dateString) => {
    try {
      const date = new Date(dateString);
      return {
        date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
        time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
    } catch (e) {
      return { date: dateString, time: '' };
    }
  };

  const { date, time } = formatDateTime(appointmentDate);

  const getStatusColor = () => {
    switch (status) {
      case 'PENDING': return COLORS.warning;
      case 'ACCEPTED': return COLORS.primary;
      case 'COMPLETED': return COLORS.success;
      case 'CANCELLED':
      case 'REJECTED':
      default: return COLORS.danger;
    }
  };

  const opponentName = role === 'PATIENT' ? `Dr. ${doctorName}` : patientName;
  const subtitle = role === 'PATIENT' ? doctorSpecialization : 'Patient';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{opponentName}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.badgeText}>{status}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.body}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>📅 Date:</Text>
          <Text style={styles.value}>{date}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>⏰ Time:</Text>
          <Text style={styles.value}>{time}</Text>
        </View>
        {symptoms && (
          <View style={styles.symptomsRow}>
            <Text style={styles.label}>🤒 Symptoms:</Text>
            <Text style={styles.symptomsText} numberOfLines={2}>{symptoms}</Text>
          </View>
        )}
        {prescription && (
          <View style={styles.prescriptionRow}>
            <Text style={styles.prescriptionLabel}>💊 Prescription:</Text>
            <Text style={styles.prescriptionText}>{prescription}</Text>
          </View>
        )}
      </View>

      {children && (
        <View style={styles.actions}>
          {children}
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  name: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text
  },
  subtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  badgeText: {
    color: '#ffffff',
    fontSize: FONT_SIZES.xs - 2,
    fontWeight: 'bold'
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm
  },
  body: {
    marginVertical: SPACING.xs
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 6
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    width: 90,
    fontWeight: '500'
  },
  value: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '500'
  },
  symptomsRow: {
    marginTop: 6
  },
  symptomsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontStyle: 'italic',
    marginTop: 2
  },
  prescriptionRow: {
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.lightBlue,
    borderRadius: 8
  },
  prescriptionLabel: {
    fontSize: FONT_SIZES.sm - 1,
    fontWeight: 'bold',
    color: COLORS.primary
  },
  prescriptionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    marginTop: 4
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm
  }
});
