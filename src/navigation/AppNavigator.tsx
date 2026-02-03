import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { HomeScreen } from '../screens/HomeScreen/HomeScreen';
import { FriendTreeScreen } from '../screens/FriendTreeScreen/FriendTreeScreen';
import { ProfileScreen } from '../screens/ProfileScreen/ProfileScreen';
import { ROUTES, BottomTabParamList } from './routes';
import { colors } from '../theme/colors';

/**
 * Main app navigator
 * Using Bottom Tab Navigation with 3 tabs:
 * - Home: Main home screen
 * - Friend Tree: Core feature - friend tree visualization
 * - Profile: User profile screen
 */

const Tab = createBottomTabNavigator<BottomTabParamList>();

/**
 * Custom tab bar icons using emoji
 */
const TabBarIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>
    {emoji}
  </Text>
);

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName={ROUTES.HOME}
        screenOptions={{
          headerShown: false, // Ẩn header mặc định
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            borderTopColor: colors.border,
          },
        }}
      >
        {/* Tab 1: Home */}
        <Tab.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ focused }) => <TabBarIcon emoji="🏠" focused={focused} />,
          }}
        />

        {/* Tab 2: Friend Tree (Core feature) */}
        <Tab.Screen
          name={ROUTES.FRIEND_TREE}
          component={FriendTreeScreen}
          options={{
            tabBarLabel: 'Cây bạn bè',
            tabBarIcon: ({ focused }) => <TabBarIcon emoji="🔗" focused={focused} />,
          }}
        />

        {/* Tab 3: Profile */}
        <Tab.Screen
          name={ROUTES.PROFILE}
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ focused }) => <TabBarIcon emoji="👤" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
