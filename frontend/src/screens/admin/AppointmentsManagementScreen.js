import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import adminService from '../../services/adminService';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES } from '../../theme/theme';

export default function AppointmentsManagementScreen() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchAppointments();
    }, [])
  );

  const fetchAppointments = async () => {
    try {
      setError('');
      const data = await adminService.getAllAppointments();
      
      // Sort by date descending
      data.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));

      setAppointments(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to retrieve appointments list.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && appointments.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <ErrorMessage message={error} />

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <View style={styles.metaInfo}>
              <Text style={styles.metaText}>Patient: {item.patientName}</Text>
              <Text style={styles.metaText}>Doctor: Dr. {item.doctorName}</Text>
            </View>
            <AppointmentCard appointment={item} role="PATIENT" />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🗓️</Text>
            <Text style={styles.emptyText}>No registered appointments found.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchAppointments}
        refreshing={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  listContainer: {
    paddingVertical: SPACING.sm,
    flexGrow: 1
  },
  cardWrapper: {
    marginVertical: 4
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xs
  },
  metaText: {
    fontSize: FONT_SIZES.xs - 1,
    fontWeight: 'bold',
    color: COLORS.textSecondary
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.xl
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm
  },
  emptyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  }
});
