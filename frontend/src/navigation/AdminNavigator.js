import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import DoctorsManagementScreen from '../screens/admin/DoctorsManagementScreen';
import PatientsManagementScreen from '../screens/admin/PatientsManagementScreen';
import AppointmentsManagementScreen from '../screens/admin/AppointmentsManagementScreen';
import { COLORS } from '../theme/theme';

const Stack = createStackNavigator();

export default function AdminNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="AdminDashboard" 
        component={AdminDashboardScreen} 
        options={{ title: 'Admin Control Center' }} 
      />
      <Stack.Screen 
        name="DoctorsManagement" 
        component={DoctorsManagementScreen} 
        options={{ title: 'Manage Doctors' }} 
      />
      <Stack.Screen 
        name="PatientsManagement" 
        component={PatientsManagementScreen} 
        options={{ title: 'Manage Patients' }} 
      />
      <Stack.Screen 
        name="AppointmentsManagement" 
        component={AppointmentsManagementScreen} 
        options={{ title: 'Manage Appointments' }} 
      />
    </Stack.Navigator>
  );
}
