import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function PatientsManagementScreen() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchPatients();
    }, [])
  );

  const fetchPatients = async () => {
    try {
      setError('');
      const data = await adminService.getAllPatients();
      setPatients(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to retrieve patients list.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && patients.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <ErrorMessage message={error} />

      <FlatList
        data={patients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.avatar}>👤</Text>
              <View>
                <Text style={styles.name}>{item.fullName}</Text>
                <Text style={styles.email}>{item.email}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <Text style={styles.label}>📞 Phone:</Text>
                <Text style={styles.value}>{item.phone || 'Not Provided'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>📅 DOB:</Text>
                <Text style={styles.value}>{item.dateOfBirth || 'Not Provided'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>🧬 Blood Group:</Text>
                <Text style={styles.value}>{item.bloodGroup || 'Not Provided'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>👫 Gender:</Text>
                <Text style={styles.value}>{item.gender || 'Not Provided'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.label}>🚨 Emergency Contact:</Text>
                <Text style={styles.value}>{item.emergencyContact || 'Not Provided'}</Text>
              </View>
              <View style={styles.medicalHistory}>
                <Text style={styles.medicalLabel}>📋 Medical History:</Text>
                <Text style={styles.medicalText}>
                  {item.medicalHistory || 'No medical conditions logged.'}
                </Text>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>👤</Text>
            <Text style={styles.emptyText}>No registered patients found.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchPatients}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatar: {
    fontSize: 32,
    marginRight: SPACING.md
  },
  name: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text
  },
  email: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm
  },
  details: {
    marginTop: SPACING.xs
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  },
  value: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '500'
  },
  medicalHistory: {
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: '#f1f3f5',
    borderRadius: 8
  },
  medicalLabel: {
    fontSize: FONT_SIZES.xs + 1,
    fontWeight: 'bold',
    color: COLORS.text
  },
  medicalText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    marginTop: 4,
    lineHeight: 18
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
