import React, { useState, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import CustomButton from '../../components/CustomButton';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function AdminDashboardScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchStats();
    }, [])
  );

  const fetchStats = async () => {
    try {
      setError('');
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to fetch admin stats.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Sign out from Admin Control Panel?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: logout }
      ]
    );
  };

  if (loading && !stats) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.welcomeTitle}>Admin Control panel</Text>
      <Text style={styles.welcomeSub}>Manage MediLink database resources and view operational statistics.</Text>

      <ErrorMessage message={error} />

      {stats && (
        <>
          {/* Earnings Card */}
          <View style={styles.earningsCard}>
            <Text style={styles.earningsLabel}>Total Platform Revenue</Text>
            <Text style={styles.earningsValue}>${stats.totalEarnings?.toFixed(2)}</Text>
            <Text style={styles.earningsSub}>Computed from completed consultation fees</Text>
          </View>

          {/* Grid Stats */}
          <View style={styles.grid}>
            <View style={styles.gridCard}>
              <Text style={styles.gridEmoji}>👨‍⚕️</Text>
              <Text style={styles.gridValue}>{stats.totalDoctors}</Text>
              <Text style={styles.gridLabel}>Doctors Registered</Text>
            </View>

            <View style={styles.gridCard}>
              <Text style={styles.gridEmoji}>👤</Text>
              <Text style={styles.gridValue}>{stats.totalPatients}</Text>
              <Text style={styles.gridLabel}>Patients Enrolled</Text>
            </View>
          </View>

          <View style={styles.grid}>
            <View style={[styles.gridCard, { flex: 1, marginRight: 0 }]}>
              <Text style={styles.gridEmoji}>🗓️</Text>
              <Text style={styles.gridValue}>{stats.totalAppointments}</Text>
              <Text style={styles.gridLabel}>Total Appointments</Text>
            </View>
          </View>

          {/* Breakdown Stats */}
          <View style={styles.statusCard}>
            <Text style={styles.statusTitle}>Appointments Status Summary</Text>
            
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: COLORS.warning }]} />
                <Text style={styles.statusLabelText}>Pending:</Text>
                <Text style={styles.statusVal}>{stats.pendingAppointments}</Text>
              </View>

              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: COLORS.primary }]} />
                <Text style={styles.statusLabelText}>Accepted:</Text>
                <Text style={styles.statusVal}>{stats.acceptedAppointments}</Text>
              </View>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: COLORS.success }]} />
                <Text style={styles.statusLabelText}>Completed:</Text>
                <Text style={styles.statusVal}>{stats.completedAppointments}</Text>
              </View>

              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: COLORS.danger }]} />
                <Text style={styles.statusLabelText}>Cancelled:</Text>
                <Text style={styles.statusVal}>{stats.cancelledAppointments}</Text>
              </View>
            </View>
          </View>

          {/* Action Navigation */}
          <Text style={styles.actionsHeader}>Administrative Actions</Text>
          
          <TouchableOpacity 
            style={styles.actionBtn}
            onPress={() => navigation.navigate('DoctorsManagement')}
          >
            <Text style={styles.actionBtnIcon}>👨‍⚕️</Text>
            <View style={styles.actionBtnTextCol}>
              <Text style={styles.actionBtnTitle}>Manage Doctors</Text>
              <Text style={styles.actionBtnDesc}>Activate or deactivate doctor practitioner accounts</Text>
            </View>
            <Text style={styles.arrow}>▶</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionBtn}
            onPress={() => navigation.navigate('PatientsManagement')}
          >
            <Text style={styles.actionBtnIcon}>👤</Text>
            <View style={styles.actionBtnTextCol}>
              <Text style={styles.actionBtnTitle}>Manage Patients</Text>
              <Text style={styles.actionBtnDesc}>View all registered patient profiles and histories</Text>
            </View>
            <Text style={styles.arrow}>▶</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionBtn}
            onPress={() => navigation.navigate('AppointmentsManagement')}
          >
            <Text style={styles.actionBtnIcon}>📅</Text>
            <View style={styles.actionBtnTextCol}>
              <Text style={styles.actionBtnTitle}>Manage Appointments</Text>
              <Text style={styles.actionBtnDesc}>Track and audit doctor consultation records</Text>
            </View>
            <Text style={styles.arrow}>▶</Text>
          </TouchableOpacity>

          <CustomButton
            title="Sign Out Admin Portal"
            onPress={handleSignOut}
            type="danger"
            style={styles.signOut}
          />
        </>
      )}
    </ScrollView>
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
  welcomeTitle: {
    fontSize: FONT_SIZES.lg + 1,
    fontWeight: 'bold',
    color: COLORS.text
  },
  welcomeSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: SPACING.md
  },
  earningsCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  earningsLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FONT_SIZES.sm,
    fontWeight: '500'
  },
  earningsValue: {
    color: '#ffffff',
    fontSize: FONT_SIZES.xxxl - 2,
    fontWeight: 'bold',
    marginVertical: 4
  },
  earningsSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: FONT_SIZES.xs - 1
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md
  },
  gridCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginRight: 8,
    alignItems: 'center',
    ...SHADOWS.sm
  },
  gridEmoji: {
    fontSize: 28,
    marginBottom: 4
  },
  gridValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text
  },
  gridLabel: {
    fontSize: FONT_SIZES.xs - 1,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginTop: 2
  },
  statusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  statusTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
    color: COLORS.text,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 6,
    marginBottom: SPACING.sm
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8
  },
  statusLabelText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginRight: 4
  },
  statusVal: {
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
    color: COLORS.text
  },
  actionsHeader: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginVertical: 6,
    ...SHADOWS.sm
  },
  actionBtnIcon: {
    fontSize: 28,
    marginRight: SPACING.md
  },
  actionBtnTextCol: {
    flex: 1
  },
  actionBtnTitle: {
    fontSize: FONT_SIZES.sm + 1,
    fontWeight: 'bold',
    color: COLORS.text
  },
  actionBtnDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  arrow: {
    fontSize: 12,
    color: COLORS.placeholder
  },
  signOut: {
    marginTop: SPACING.lg
  }
});
