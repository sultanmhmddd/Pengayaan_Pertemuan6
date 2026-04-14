import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    // ThemeProvider adalah React Context bawaan navigasi untuk tema
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Tabs screenOptions={{ 
        tabBarActiveTintColor: colorScheme === 'dark' ? '#fff' : '#007AFF',
        headerShown: true 
      }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="two" // Pastikan file app/(tabs)/two.tsx ada
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="bookmarks" // Pastikan file app/(tabs)/bookmarks.tsx ada
          options={{
            title: 'Saved',
            tabBarIcon: ({ color }) => <Ionicons name="bookmark" size={24} color={color} />,
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}