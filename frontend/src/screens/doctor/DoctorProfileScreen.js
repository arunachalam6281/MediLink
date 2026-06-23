import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';
import CustomButton from '../../components/CustomButton';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function DoctorProfileScreen({ navigation }) {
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
      const data = await doctorService.getProfile(profileId);
      setProfile(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to load doctor profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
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
            <Text style={styles.avatarEmoji}>👨‍⚕️</Text>
            <Text style={styles.profileName}>Dr. {profile.fullName}</Text>
            <Text style={styles.profileRole}>{profile.specialization}</Text>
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
            <Text style={styles.sectionTitle}>Professional Profile</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Experience:</Text>
              <Text style={styles.infoValue}>{profile.experienceYears || 0} Years</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Consultation Fee:</Text>
              <Text style={styles.infoValue}>${profile.consultationFee}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Availability Hours:</Text>
              <Text style={styles.infoValue}>{profile.availabilityHours || 'Not Configured'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Profile Status:</Text>
              <Text style={[
                styles.infoValue, 
                { color: profile.status === 'ACTIVE' ? COLORS.success : COLORS.danger }
              ]}>
                {profile.status}
              </Text>
            </View>
          </View>

          <CustomButton
            title="Edit Profile"
            onPress={() => navigation.navigate('UpdateDoctorProfile', { profile })}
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
    fontSize: FONT_SIZES.sm,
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
  btn: {
    marginTop: SPACING.sm
  },
  logoutBtn: {
    marginTop: SPACING.sm
  }
});
