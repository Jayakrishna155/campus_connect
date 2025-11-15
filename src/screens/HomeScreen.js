import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Card from '../components/Card';
import Header from '../components/Header';

/**
 * Home Screen - Main landing page with navigation cards
 */
const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header title="Campus Connect" />
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.welcomeText}>Welcome to Campus Connect!</Text>
        <Text style={styles.subtitleText}>Explore what's happening on campus</Text>

        <Card
          title="📢 Notices"
          description="Stay updated with important announcements and updates"
          onPress={() => navigation.navigate('Notices')}
        />

        <Card
          title="📅 Events"
          description="Discover upcoming events and activities"
          onPress={() => navigation.navigate('Events')}
        />

        <Card
          title="🎯 Clubs"
          description="Browse and join student clubs and organizations"
          onPress={() => navigation.navigate('Clubs')}
        />

        <Card
          title="👤 Profile"
          description="View and manage your profile information"
          onPress={() => navigation.navigate('Profile')}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
});

export default HomeScreen;

