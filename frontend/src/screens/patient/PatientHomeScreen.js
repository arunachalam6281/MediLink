import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import appointmentService from '../../services/appointmentService';
import AppointmentCard from '../../components/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function PatientHomeScreen({ navigation }) {
  const { user, profileId } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (profileId) {
        fetchUpcomingAppointments();
      } else {
        setLoading(false);
      }
    }, [profileId])
  );

  const fetchUpcomingAppointments = async () => {
    try {
      setError('');
      const data = await appointmentService.getPatientAppointments(profileId);
      
      // Filter for PENDING or ACCEPTED future appointments
      const upcoming = data.filter(appt => {
        const isFuture = new Date(appt.appointmentDate) > new Date();
        return isFuture && (appt.status === 'PENDING' || appt.status === 'ACCEPTED');
      });

      // Sort by date ascending
      upcoming.sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));
      
      setAppointments(upcoming);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to fetch appointments');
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
              fetchUpcomingAppointments();
            } catch (err) {
              Alert.alert('Error', err.formattedMessage || 'Failed to cancel appointment');
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.welcomeRow}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.fullName}</Text>
        </View>
        <Text style={styles.avatar}>👤</Text>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsRow}>
        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => navigation.navigate('DoctorsTab', { screen: 'DoctorList' })}
        >
          <Text style={styles.actionIcon}>👨‍⚕️</Text>
          <Text style={styles.actionLabel}>Find Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => navigation.navigate('HistoryTab')}
        >
          <Text style={styles.actionIcon}>📅</Text>
          <Text style={styles.actionLabel}>Appointments</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => navigation.navigate('ProfileTab', { screen: 'PatientProfile' })}
        >
          <Text style={styles.actionIcon}>⚙️</Text>
          <Text style={styles.actionLabel}>My Profile</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Upcoming Consultations</Text>
      <ErrorMessage message={error} />
    </View>
  );

  if (loading && appointments.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <FlatList
      data={appointments}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={renderHeader}
      renderItem={({ item }) => (
        <AppointmentCard appointment={item} role="PATIENT">
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => handleCancelAppointment(item.id)}
          >
            <Text style={styles.cancelBtnText}>Cancel Consultation</Text>
          </TouchableOpacity>
        </AppointmentCard>
      )}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🗓️</Text>
          <Text style={styles.emptyText}>No upcoming appointments scheduled.</Text>
          <TouchableOpacity 
            style={styles.bookNowBtn}
            onPress={() => navigation.navigate('DoctorsTab', { screen: 'DoctorList' })}
          >
            <Text style={styles.bookNowText}>Book a Consultation Now</Text>
          </TouchableOpacity>
        </View>
      }
      contentContainerStyle={styles.listContainer}
      onRefresh={fetchUpcomingAppointments}
      refreshing={loading}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.background,
    flexGrow: 1
  },
  headerContainer: {
    padding: SPACING.md,
  },
  welcomeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  welcomeText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  },
  userName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 2
  },
  avatar: {
    fontSize: 36
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md + 1,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginHorizontal: 4,
    alignItems: 'center',
    ...SHADOWS.sm
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: SPACING.xs
  },
  actionLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.text
  },
  cancelBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  cancelBtnText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold'
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.md
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm
  },
  emptyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.md
  },
  bookNowBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 8
  },
  bookNowText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: FONT_SIZES.sm
  }
});
