import AsyncStorage from '@react-native-async-storage/async-storage';

// Keys for AsyncStorage
const STORAGE_KEYS = {
  SAVED_NOTICES: 'saved_notices',
  USER_PROFILE: 'user_profile',
  USER_SESSION: 'user_session',
  EVENTS: 'events',
};

/**
 * Save notices to AsyncStorage
 * @param {Array} notices - Array of notice IDs to save
 */
export const saveNotices = async (notices) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SAVED_NOTICES, JSON.stringify(notices));
  } catch (error) {
    console.error('Error saving notices:', error);
  }
};

/**
 * Get saved notices from AsyncStorage
 * @returns {Array} Array of saved notice IDs
 */
export const getSavedNotices = async () => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_NOTICES);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error getting saved notices:', error);
    return [];
  }
};

/**
 * Save user profile to AsyncStorage
 * @param {Object} profile - User profile object
 */
export const saveUserProfile = async (profile) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving profile:', error);
  }
};

/**
 * Get user profile from AsyncStorage
 * @returns {Object} User profile object
 */
export const getUserProfile = async () => {
  try {
    const profile = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

/**
 * Save user session to AsyncStorage
 * @param {Object} session - User session object (username, role)
 */
export const saveUserSession = async (session) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(session));
  } catch (error) {
    console.error('Error saving session:', error);
  }
};

/**
 * Get user session from AsyncStorage
 * @returns {Object} User session object
 */
export const getUserSession = async () => {
  try {
    const session = await AsyncStorage.getItem(STORAGE_KEYS.USER_SESSION);
    return session ? JSON.parse(session) : null;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
};

/**
 * Clear user session from AsyncStorage
 */
export const clearUserSession = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_SESSION);
  } catch (error) {
    console.error('Error clearing session:', error);
  }
};

/**
 * Save events to AsyncStorage
 * @param {Array} events - Array of event objects
 */
export const saveEvents = async (events) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  } catch (error) {
    console.error('Error saving events:', error);
  }
};

/**
 * Get events from AsyncStorage
 * @returns {Array} Array of event objects
 */
export const getEvents = async () => {
  try {
    const events = await AsyncStorage.getItem(STORAGE_KEYS.EVENTS);
    return events ? JSON.parse(events) : null;
  } catch (error) {
    console.error('Error getting events:', error);
    return null;
  }
};

