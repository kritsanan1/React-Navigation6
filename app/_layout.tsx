
import React, { useEffect } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Platform } from 'react-native';
import { Stack } from 'expo-router';

export default function RootLayout() {
  useEffect(() => {
    if (__DEV__ && Platform.OS === 'web') {
      // Enable React DevTools
      console.log('🚀 Development mode enabled');
      console.log('📱 Open Chrome DevTools (F12) to debug');
      console.log('🔍 Network tab available for API debugging');
      console.log('⚛️  React DevTools extension recommended');
    }
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <PaperProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
