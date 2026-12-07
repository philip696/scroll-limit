import React from 'react';
import { Slot } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../../App';

export default function RootLayout() {
  return (
    <SafeAreaProvider style={styles.canvas}>
      <App><Slot /></App>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  canvas: { backgroundColor: '#E2D9CF' },
});
