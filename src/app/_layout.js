import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="quiz" />
        <Stack.Screen name="programs" />
        <Stack.Screen name="mentor" />
        <Stack.Screen name="calendar" />
        <Stack.Screen name="pc" />
      </Stack>
    </SafeAreaProvider>
  );
}
