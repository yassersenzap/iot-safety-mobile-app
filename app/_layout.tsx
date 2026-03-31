import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { EmergencyOverlay } from '@/components/EmergencyOverlay';
import { useRealtimeSync } from '@/hooks/useRealtimeSync';

export default function RootLayout() {
  useRealtimeSync();

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#081421' },
          headerTintColor: '#F3F7FF',
          contentStyle: { backgroundColor: '#020712' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="incidents/[eventId]" options={{ title: 'Détail incident' }} />
        <Stack.Screen name="emergency" options={{ title: "Centre d'urgence" }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <EmergencyOverlay />
    </SafeAreaProvider>
  );
}
