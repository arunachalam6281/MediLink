import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import PatientHomeScreen from '../screens/patient/PatientHomeScreen';
import DoctorListScreen from '../screens/patient/DoctorListScreen';
import BookAppointmentScreen from '../screens/patient/BookAppointmentScreen';
import AppointmentHistoryScreen from '../screens/patient/AppointmentHistoryScreen';
import PatientProfileScreen from '../screens/patient/PatientProfileScreen';
import UpdateProfileScreen from '../screens/patient/UpdateProfileScreen';
import { COLORS } from '../theme/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function DoctorsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="DoctorList" 
        component={DoctorListScreen} 
        options={{ title: 'Find Doctors' }} 
      />
      <Stack.Screen 
        name="BookAppointment" 
        component={BookAppointmentScreen} 
        options={{ title: 'Book Appointment' }} 
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="PatientProfile" 
        component={PatientProfileScreen} 
        options={{ title: 'My Profile' }} 
      />
      <Stack.Screen 
        name="UpdateProfile" 
        component={UpdateProfileScreen} 
        options={{ title: 'Edit Profile' }} 
      />
    </Stack.Navigator>
  );
}

export default function PatientNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon = '🏠';
          if (route.name === 'HomeTab') icon = '🏠';
          else if (route.name === 'DoctorsTab') icon = '👨‍⚕️';
          else if (route.name === 'HistoryTab') icon = '📅';
          else if (route.name === 'ProfileTab') icon = '👤';
          return <Text style={{ fontSize: 20, color: focused ? COLORS.primary : COLORS.textSecondary }}>{icon}</Text>;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          paddingBottom: 5,
          height: 60,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
        },
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={PatientHomeScreen} 
        options={{ title: 'MediLink Home', tabBarLabel: 'Home' }} 
      />
      <Tab.Screen 
        name="DoctorsTab" 
        component={DoctorsStack} 
        options={{ headerShown: false, tabBarLabel: 'Doctors' }} 
      />
      <Tab.Screen 
        name="HistoryTab" 
        component={AppointmentHistoryScreen} 
        options={{ title: 'Appointments', tabBarLabel: 'History' }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileStack} 
        options={{ headerShown: false, tabBarLabel: 'Profile' }} 
      />
    </Tab.Navigator>
  );
}
