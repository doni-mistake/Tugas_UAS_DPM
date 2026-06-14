import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";
import { Color } from '@/constants/color';

const TabLayout = () => {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: Color.primary,
      tabBarInactiveTintColor: "#64748b",
      tabBarStyle: {
        backgroundColor: "white",
        borderTopColor: "#e2e8f0",
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 10,
        height: 60,
      }
    }}>
      <Tabs.Screen 
        name="index" 
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="produk" 
        options={{
          title: "Produk",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cube" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="about" 
        options={{
          title: "About",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          ),
        }} 
      />
    </Tabs>
  );
};

export default TabLayout;