// app/_layout.tsx
import React, { createContext, useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Slot } from 'expo-router';
import CustomHeader from '../components/CustomHeader'; // move header into components

// Theme Context
const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function RootLayout() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <View
        style={{ flex: 1, backgroundColor: isDark ? '#121212' : '#F8F8F8' }}
      >
        <CustomHeader />
        <Slot />
      </View>
    </ThemeContext.Provider>
  );
}
