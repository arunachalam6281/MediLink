import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import DoctorHomeScreen from '../screens/doctor/DoctorHomeScreen';
import UpdateAvailabilityScreen from '../screens/doctor/UpdateAvailabilityScreen';
import DoctorProfileScreen from '../screens/doctor/DoctorProfileScreen';
import UpdateDoctorProfileScreen from '../screens/doctor/UpdateDoctorProfileScreen';
import { COLORS } from '../theme/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function DoctorProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="DoctorProfile" 
        component={DoctorProfileScreen} 
        options={{ title: 'My Profile' }} 
      />
      <Stack.Screen 
        name="UpdateDoctorProfile" 
        component={UpdateDoctorProfileScreen} 
        options={{ title: 'Edit Profile' }} 
      />
    </Stack.Navigator>
  );
}

export default function DoctorNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon = '📅';
          if (route.name === 'HomeTab') icon = '📅';
          else if (route.name === 'AvailabilityTab') icon = '⏰';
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
        component={DoctorHomeScreen} 
        options={{ title: 'Doctor Dashboard', tabBarLabel: 'Appointments' }} 
      />
      <Tab.Screen 
        name="AvailabilityTab" 
        component={UpdateAvailabilityScreen} 
        options={{ title: 'Set Availability', tabBarLabel: 'Availability' }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={DoctorProfileStack} 
        options={{ headerShown: false, tabBarLabel: 'Profile' }} 
      />
    </Tab.Navigator>
  );
}
