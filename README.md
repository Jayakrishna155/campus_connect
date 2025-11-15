# Campus Connect

A dynamic React Native (Expo) mobile app for campus information management with role-based access (Admin & Student).

## Features

### Authentication & Role-Based Access
- **Login System**: Common login page for both Admin and Student roles
- **Role-Based Dashboards**: Different interfaces based on user role
- **Session Management**: Persistent login sessions using AsyncStorage

### Student Features
- **Home Screen**: Quick access to all main features
- **Notices**: View and save important campus announcements
- **Events**: Browse dynamically updated campus events (real-time from admin)
- **Clubs**: Explore student clubs and organizations
- **Profile**: Manage your profile information with logout functionality

### Admin Features
- **Admin Dashboard**: Dedicated dashboard for managing events
- **Dynamic Event Management**: Add, edit, and delete events in real-time
- **Event CRUD Operations**: Full create, read, update, delete functionality
- **Real-time Updates**: Changes reflect immediately for all users

## Project Structure

```
campus_connect/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Card.js
│   │   ├── Header.js
│   │   └── ListItem.js
│   ├── screens/         # App screens
│   │   ├── LoginScreen.js      # Authentication screen
│   │   ├── HomeScreen.js       # Student home
│   │   ├── NoticesScreen.js
│   │   ├── EventsScreen.js     # Dynamic events (student view)
│   │   ├── ClubsScreen.js
│   │   ├── ProfileScreen.js
│   │   └── AdminDashboard.js   # Admin event management
│   ├── context/         # React Context
│   │   └── AuthContext.js      # Authentication state management
│   ├── navigation/      # Navigation setup
│   │   └── AppNavigator.js     # Role-based routing
│   ├── data/            # Sample data
│   │   └── sampleData.js
│   └── utils/           # Utility functions
│       └── storage.js          # AsyncStorage helpers
├── App.js               # Main app entry point
├── package.json
└── app.json
```

## Installation

1. **Clean install (recommended):**
```bash
# Remove node_modules and package-lock.json if they exist
rm -rf node_modules package-lock.json

# Install dependencies
npm install

# Fix version compatibility with Expo SDK 54
npx expo install --fix

```

2. **Start the Expo development server:**
```bash
npm start
```

3. **Run on Android:**
```bash
npm run android
```
Or press `a` in the Expo terminal after running `npm start`

4. **Run on iOS:**
```bash
npm run ios
```
Or press `i` in the Expo terminal after running `npm start`

5. **Alternative:** Scan the QR code with Expo Go app on your phone

## Troubleshooting

If you encounter version errors, run:
```bash
npx expo install @react-native-async-storage/async-storage
npx expo install --fix
```

This ensures all packages are compatible with Expo SDK 54.

## Login Credentials

### Admin Access
- **Username**: `admin`
- **Password**: `admin123`

### Student Access
- Any username and password combination works (for demo purposes)

## Technologies Used

- React Native (Expo)
- React Navigation (Bottom Tabs + Stack)
- React Context API (Authentication state management)
- AsyncStorage for local data persistence
- React Hooks (useState, useEffect, useContext)

## Features Implementation

### Dynamic vs Static
- **Previous Version**: Static events from sample data
- **Current Version**: **Dynamic events** - Admin can add/edit/delete events, changes reflect in real-time for all users

### Authentication System
- **Login Screen**: Role selection (Admin/Student) with credentials
- **Auth Context**: Global authentication state management
- **Session Persistence**: Login state saved using AsyncStorage
- **Auto-logout**: Session persists until explicit logout

### Dynamic Event Management
- **Admin Dashboard**: Full CRUD operations for events
- **Real-time Updates**: Events stored in AsyncStorage, loaded dynamically
- **Student View**: Events screen automatically shows latest events from storage
- **Form Validation**: Input validation for event creation/editing

### Data Persistence
- **AsyncStorage**: Used for:
  - User authentication sessions
  - User profile information
  - Saved/bookmarked notices
  - **Dynamic events** (admin-managed)

### Navigation
- **Role-Based Routing**: Different navigation stacks for Admin vs Student
- **Conditional Rendering**: Login screen shown when not authenticated
- **Stack Navigation**: Proper navigation flow with logout handling

## Notes

- Events are now **fully dynamic** - Admin can manage them through the dashboard
- All data persists locally using AsyncStorage
- No backend connection required
- Session persists across app restarts
- Changes made by admin are immediately visible to all users

# campus_connect
