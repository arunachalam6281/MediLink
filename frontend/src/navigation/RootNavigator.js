import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import PatientNavigator from './PatientNavigator';
import DoctorNavigator from './DoctorNavigator';
import AdminNavigator from './AdminNavigator';
import { COLORS } from '../theme/theme';

export default function RootNavigator() {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!isAuthenticated || !user) {
    return <AuthNavigator />;
  }

  // Role-based routing
  const role = user.role;

  if (role === 'ROLE_PATIENT') {
    return <PatientNavigator />;
  } else if (role === 'ROLE_DOCTOR') {
    return <DoctorNavigator />;
  } else if (role === 'ROLE_ADMIN') {
    return <AdminNavigator />;
  }

  // Fallback to Auth in case of incorrect configuration
  return <AuthNavigator />;
}
