import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, RefreshControl } from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import { sampleClubs } from '../data/sampleData';

/**
 * Clubs Screen - Displays list of student clubs
 */
const ClubsScreen = ({ navigation }) => {
  const [clubs, setClubs] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load clubs on component mount
  useEffect(() => {
    loadClubs();
  }, []);

  // Load clubs from sample data
  const loadClubs = () => {
    setClubs(sampleClubs);
  };

  // Refresh clubs
  const onRefresh = () => {
    setRefreshing(true);
    // Simulate loading delay
    setTimeout(() => {
      setClubs(sampleClubs);
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <Header title="Clubs" />
      <View style={styles.refreshContainer}>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {clubs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No clubs available</Text>
          </View>
        ) : (
          clubs.map((club) => (
            <ListItem
              key={club.id}
              title={club.name}
              subtitle={`${club.category} • ${club.members} members`}
              description={club.description}
              onPress={() => {}}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  refreshContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  refreshButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#6200ee',
    borderRadius: 8,
  },
  refreshButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
});

export default ClubsScreen;

