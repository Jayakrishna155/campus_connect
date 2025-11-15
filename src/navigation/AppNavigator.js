import React from 'react';
import { Text, View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import NoticesScreen from '../screens/NoticesScreen';
import EventsScreen from '../screens/EventsScreen';
import ClubsScreen from '../screens/ClubsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AdminDashboard from '../screens/AdminDashboard';

// Create navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Home Stack Navigator
 * Contains the Home screen and related screens
 */
const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
    </Stack.Navigator>
  );
};

/**
 * Notices Stack Navigator
 * Contains the Notices screen and related screens
 */
const NoticesStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="NoticesMain" component={NoticesScreen} />
    </Stack.Navigator>
  );
};

/**
 * Events Stack Navigator
 * Contains the Events screen and related screens
 */
const EventsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EventsMain" component={EventsScreen} />
    </Stack.Navigator>
  );
};

/**
 * Clubs Stack Navigator
 * Contains the Clubs screen and related screens
 */
const ClubsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ClubsMain" component={ClubsScreen} />
    </Stack.Navigator>
  );
};

/**
 * Profile Stack Navigator
 * Contains the Profile screen and related screens
 */
const ProfileStack = ({ navigation }) => {
  const { logout } = useAuth();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain">
        {(props) => <ProfileScreen {...props} onLogout={logout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

/**
 * Student Tab Navigator
 * Bottom tab navigation for student users
 */
const StudentTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: '#999999',
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <TabIcon icon="🏠" color={color} />,
        }}
      />
      <Tab.Screen
        name="Notices"
        component={NoticesStack}
        options={{
          tabBarLabel: 'Notices',
          tabBarIcon: ({ color }) => <TabIcon icon="📢" color={color} />,
        }}
      />
      <Tab.Screen
        name="Events"
        component={EventsStack}
        options={{
          tabBarLabel: 'Events',
          tabBarIcon: ({ color }) => <TabIcon icon="📅" color={color} />,
        }}
      />
      <Tab.Screen
        name="Clubs"
        component={ClubsStack}
        options={{
          tabBarLabel: 'Clubs',
          tabBarIcon: ({ color }) => <TabIcon icon="🎯" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <TabIcon icon="👤" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

/**
 * Admin Stack Navigator
 * Contains Admin Dashboard
 */
const AdminStack = () => {
  const { logout } = useAuth();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminDashboard">
        {(props) => <AdminDashboard {...props} onLogout={logout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

/**
 * Main App Navigator
 * Handles authentication flow and role-based routing
 */
const AppNavigator = () => {
  const { user, login, loading } = useAuth();

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // Not authenticated - show login screen
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} onLogin={login} />}
          </Stack.Screen>
        ) : user.role === 'admin' ? (
          // Admin user - show admin dashboard
          <Stack.Screen name="Admin" component={AdminStack} />
        ) : (
          // Student user - show student tabs
          <Stack.Screen name="Student" component={StudentTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Simple icon component for tabs (using emoji)
const TabIcon = ({ icon, color }) => {
  return <Text style={{ fontSize: 24 }}>{icon}</Text>;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666666',
  },
});

export default AppNavigator;
