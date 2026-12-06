import { Stack } from 'expo-router';
import * as SystemUI from 'expo-system-ui';
import UserProvider from '@/context/UserProvider';

SystemUI.setBackgroundColorAsync('#101512').catch(() => {});

export default function Layout() {
  return (
    <UserProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#101512' },
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Screen name="sign-up" />
        <Stack.Screen name="forgot-pass" />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="[id]" />
        <Stack.Screen name="add-dish" />
        <Stack.Screen name="edit-dish" />
      </Stack>
    </UserProvider>
  );
}
