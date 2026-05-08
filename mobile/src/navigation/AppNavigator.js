import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Map as MapIcon, Calendar, User, Shield } from 'lucide-react-native';

// Patient Screens
import HomeScreen from '../screens/patient/HomeScreen';
import SearchResultsScreen from '../screens/patient/SearchResultsScreen';
import FacilityDetailsScreen from '../screens/patient/FacilityDetailsScreen';
import MapViewScreen from '../screens/patient/MapViewScreen';
import BookAppointmentScreen from '../screens/patient/BookAppointmentScreen';
import AppointmentSuccessScreen from '../screens/patient/AppointmentSuccessScreen';
import ChatScreen from '../screens/patient/ChatScreen';

// Staff Screens
import StaffLoginScreen from '../screens/staff/StaffLoginScreen';
import StaffDashboardScreen from '../screens/staff/StaffDashboardScreen';
import UpdateQueueScreen from '../screens/staff/UpdateQueueScreen';
import ReportInterruptionScreen from '../screens/staff/ReportInterruptionScreen';

// Admin Screens
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import FacilityManagementScreen from '../screens/admin/FacilityManagementScreen';
import AlgorithmConfigScreen from '../screens/admin/AlgorithmConfigScreen';
import AuditLogsScreen from '../screens/admin/AuditLogsScreen';
import UserManagementScreen from '../screens/admin/UserManagementScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const PatientTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        let Icon;
        if (route.name === 'HomeTab') Icon = Home;
        else if (route.name === 'MapTab') Icon = MapIcon;
        else if (route.name === 'AppointmentsTab') Icon = Calendar;
        else if (route.name === 'ProfileTab') Icon = User;
        return <Icon color={color} size={size} />;
      },
      tabBarActiveTintColor: '#2563eb',
      tabBarInactiveTintColor: 'gray',
      headerShown: false
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
    <Tab.Screen name="MapTab" component={MapViewScreen} options={{ title: 'Map' }} />
    <Tab.Screen name="AppointmentsTab" component={HomeScreen} options={{ title: 'Bookings' }} />
    <Tab.Screen name="ProfileTab" component={StaffLoginScreen} options={{ title: 'Staff Portal' }} />
  </Tab.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Core Patient Flow */}
        <Stack.Screen name="Main" component={PatientTabNavigator} />
        <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
        <Stack.Screen name="FacilityDetails" component={FacilityDetailsScreen} />
        <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
        <Stack.Screen name="AppointmentSuccess" component={AppointmentSuccessScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />

        {/* Staff Operations */}
        <Stack.Screen name="StaffDashboard" component={StaffDashboardScreen} />
        <Stack.Screen name="UpdateQueue" component={UpdateQueueScreen} />
        <Stack.Screen name="ReportInterruption" component={ReportInterruptionScreen} />

        {/* Administrative Panel */}
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
        <Stack.Screen name="FacilityManagement" component={FacilityManagementScreen} />
        <Stack.Screen name="AlgorithmConfig" component={AlgorithmConfigScreen} />
        <Stack.Screen name="AuditLogs" component={AuditLogsScreen} />
        <Stack.Screen name="UserManagement" component={UserManagementScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
