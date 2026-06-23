import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function DoctorsManagementScreen() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchDoctors();
    }, [])
  );

  const fetchDoctors = async () => {
    try {
      setError('');
      const data = await adminService.getAllDoctors();
      setDoctors(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to retrieve doctors list.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    const actionLabel = nextStatus === 'ACTIVE' ? 'activate' : 'deactivate';

    Alert.alert(
      `${nextStatus === 'ACTIVE' ? 'Activate' : 'Deactivate'} Account`,
      `Are you sure you want to ${actionLabel} this doctor account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            try {
              setLoading(true);
              await adminService.updateDoctorStatus(id, nextStatus);
              Alert.alert('Success', `Doctor account successfully updated to ${nextStatus}.`);
              fetchDoctors();
            } catch (err) {
              Alert.alert('Error', err.formattedMessage || 'Failed to toggle account status.');
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  if (loading && doctors.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <ErrorMessage message={error} />

      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isActive = item.status === 'ACTIVE';
          return (
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.avatar}>👨‍⚕️</Text>
                <View style={styles.infoCol}>
                  <Text style={styles.name}>Dr. {item.fullName}</Text>
                  <Text style={styles.spec}>{item.specialization}</Text>
                  <Text style={styles.detail}>Fee: ${item.consultationFee} | Exp: {item.experienceYears} Years</Text>
                  <Text style={styles.detail}>Email: {item.email}</Text>
                  <Text style={styles.detail}>Hours: {item.availabilityHours || 'Not configured'}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.footerRow}>
                <View style={[styles.badge, { backgroundColor: isActive ? COLORS.success : COLORS.danger }]}>
                  <Text style={styles.badgeText}>{item.status}</Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.statusBtn,
                    { borderColor: isActive ? COLORS.danger : COLORS.success }
                  ]}
                  onPress={() => handleToggleStatus(item.id, item.status)}
                >
                  <Text style={[
                    styles.statusBtnText,
                    { color: isActive ? COLORS.danger : COLORS.success }
                  ]}>
                    {isActive ? 'Deactivate' : 'Activate'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🩺</Text>
            <Text style={styles.emptyText}>No registered doctors found.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchDoctors}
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
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
    marginHorizontal: SPACING.md,
    ...SHADOWS.sm
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatar: {
    fontSize: 40,
    marginRight: SPACING.md
  },
  infoCol: {
    flex: 1
  },
  name: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text
  },
  spec: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginVertical: 2
  },
  detail: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 1
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8
  },
  badgeText: {
    color: '#ffffff',
    fontSize: FONT_SIZES.xs - 2,
    fontWeight: 'bold'
  },
  statusBtn: {
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: 6
  },
  statusBtnText: {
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
