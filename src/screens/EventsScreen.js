import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, RefreshControl } from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import { getEvents } from '../utils/storage';
import { sampleEvents } from '../data/sampleData';

/**
 * Events Screen - Displays list of upcoming events (Dynamic)
 */
const EventsScreen = ({ navigation }) => {
  const [events, setEvents] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load events on component mount
  useEffect(() => {
    loadEvents();
  }, []);

  // Focus listener to reload events when screen is focused
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadEvents();
    });
    return unsubscribe;
  }, [navigation]);

  // Load events from storage (dynamic) or fallback to sample data
  const loadEvents = async () => {
    try {
      const savedEvents = await getEvents();
      if (savedEvents && savedEvents.length > 0) {
        setEvents(savedEvents);
      } else {
        // Fallback to sample events if no events exist
        setEvents(sampleEvents);
      }
    } catch (error) {
      console.error('Error loading events:', error);
      setEvents(sampleEvents);
    }
  };

  // Refresh events
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <Header title="Events" />
      <View style={styles.refreshContainer}>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {events.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No events available</Text>
          </View>
        ) : (
          events.map((event) => (
            <ListItem
              key={event.id}
              title={event.title}
              subtitle={`📅 ${event.date} | ⏰ ${event.time} | 📍 ${event.location}`}
              description={event.description}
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

export default EventsScreen;

