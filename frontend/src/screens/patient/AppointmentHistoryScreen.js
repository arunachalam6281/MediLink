import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import patientService from '../../services/patientService';
import appointmentService from '../../services/appointmentService';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES } from '../../theme/theme';

export default function AppointmentHistoryScreen() {
  const { profileId } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (profileId) {
        fetchAppointments();
      }
    }, [profileId])
  );

  const fetchAppointments = async () => {
    try {
      setError('');
      const data = await patientService.getAppointmentHistory(profileId);
      
      // Sort by date descending
      data.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));

      setAppointments(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to fetch appointments history.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = (id) => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await appointmentService.cancelAppointment(id);
              Alert.alert('Success', 'Appointment cancelled successfully');
              fetchAppointments();
            } catch (err) {
              Alert.alert('Error', err.formattedMessage || 'Failed to cancel appointment');
              setLoading(false);
            }
          }
        }
      ]
    );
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
        renderItem={({ item }) => {
          const showCancel = item.status === 'PENDING' || item.status === 'ACCEPTED';
          return (
            <AppointmentCard appointment={item} role="PATIENT">
              {showCancel && (
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => handleCancelAppointment(item.id)}
                >
                  <Text style={styles.cancelText}>Cancel Consultation</Text>
                </TouchableOpacity>
              )}
            </AppointmentCard>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyText}>No appointments record found.</Text>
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
  cancelBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  cancelText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold'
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
