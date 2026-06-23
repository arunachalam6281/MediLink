import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import patientService from '../../services/patientService';
import CustomButton from '../../components/CustomButton';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function PatientProfileScreen({ navigation }) {
  const { profileId, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (profileId) {
        fetchProfile();
      }
    }, [profileId])
  );

  const fetchProfile = async () => {
    try {
      setError('');
      const data = await patientService.getProfile(profileId);
      setProfile(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to load profile details');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of MediLink?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: logout }
      ]
    );
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
      <ErrorMessage message={error} />
      
      {profile && (
        <>
          <View style={styles.avatarCard}>
            <Text style={styles.avatarEmoji}>👤</Text>
            <Text style={styles.profileName}>{profile.fullName}</Text>
            <Text style={styles.profileRole}>Patient Member</Text>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Account Details</Text>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email:</Text>
              <Text style={styles.infoValue}>{profile.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone:</Text>
              <Text style={styles.infoValue}>{profile.phone || 'Not Provided'}</Text>
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Medical Information</Text>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Date of Birth:</Text>
              <Text style={styles.infoValue}>{profile.dateOfBirth || 'Not Provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Gender:</Text>
              <Text style={styles.infoValue}>{profile.gender || 'Not Provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Blood Group:</Text>
              <Text style={styles.infoValue}>{profile.bloodGroup || 'Not Provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Emergency Contact:</Text>
              <Text style={styles.infoValue}>{profile.emergencyContact || 'Not Provided'}</Text>
            </View>

            <Text style={styles.subHeader}>Medical History</Text>
            <View style={styles.historyBox}>
              <Text style={styles.historyText}>
                {profile.medicalHistory || 'No chronic conditions, past surgeries, or allergies logged.'}
              </Text>
            </View>
          </View>

          <CustomButton
            title="Edit Medical Details"
            onPress={() => navigation.navigate('UpdateProfile', { profile })}
            type="primary"
            style={styles.btn}
          />

          <CustomButton
            title="Sign Out"
            onPress={handleLogout}
            type="danger"
            style={styles.logoutBtn}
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
  avatarCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  avatarEmoji: {
    fontSize: 64,
    marginBottom: SPACING.xs
  },
  profileName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text
  },
  profileRole: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginTop: 4
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.sm
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 4
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f5'
  },
  infoLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500'
  },
  infoValue: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '600'
  },
  subHeader: {
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs
  },
  historyBox: {
    backgroundColor: '#f1f3f5',
    padding: SPACING.sm,
    borderRadius: 8,
    marginTop: 4
  },
  historyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 20
  },
  btn: {
    marginTop: SPACING.sm
  },
  logoutBtn: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.danger
  }
});
