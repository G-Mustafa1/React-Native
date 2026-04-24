import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const TabsRoot = () => {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        // headerShown: false,

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'index') {
            iconName = 'home-outline';
          } 
          else if (route.name === 'about') {
            iconName = 'information-circle-outline';
          } 
          else if (route.name === 'profile') {
            iconName = 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },

        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="about" options={{ title: "About" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  )
}

export default TabsRoot