import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, RefreshControl } from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import { sampleNotices } from '../data/sampleData';
import { getSavedNotices, saveNotices } from '../utils/storage';

/**
 * Notices Screen - Displays list of campus notices
 */
const NoticesScreen = ({ navigation }) => {
  const [notices, setNotices] = useState([]);
  const [savedNoticeIds, setSavedNoticeIds] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load notices and saved notices on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Load notices and saved notices from storage
  const loadData = async () => {
    const saved = await getSavedNotices();
    setSavedNoticeIds(saved);
    setNotices(sampleNotices);
  };

  // Refresh data
  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate loading delay
    setTimeout(() => {
      setNotices(sampleNotices);
      setRefreshing(false);
    }, 1000);
  };

  // Toggle save/unsave notice
  const toggleSaveNotice = async (noticeId) => {
    let updatedSaved;
    if (savedNoticeIds.includes(noticeId)) {
      updatedSaved = savedNoticeIds.filter((id) => id !== noticeId);
    } else {
      updatedSaved = [...savedNoticeIds, noticeId];
    }
    setSavedNoticeIds(updatedSaved);
    await saveNotices(updatedSaved);
  };

  return (
    <View style={styles.container}>
      <Header title="Notices" />
      <View style={styles.refreshContainer}>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {notices.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No notices available</Text>
          </View>
        ) : (
          notices.map((notice) => (
            <ListItem
              key={notice.id}
              title={notice.title}
              subtitle={`Date: ${notice.date}`}
              description={notice.description}
              onPress={() => toggleSaveNotice(notice.id)}
            />
          ))
        )}
        {savedNoticeIds.length > 0 && (
          <View style={styles.savedContainer}>
            <Text style={styles.savedText}>
              💾 {savedNoticeIds.length} notice(s) saved
            </Text>
          </View>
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
  savedContainer: {
    padding: 16,
    marginTop: 8,
    alignItems: 'center',
  },
  savedText: {
    fontSize: 14,
    color: '#6200ee',
    fontWeight: '500',
  },
});

export default NoticesScreen;

