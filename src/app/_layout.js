import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const fontDefinitions = [
  { fontFamily: 'Inter', fontDefinitions: [{ path: require('../../assets/fonts/Inter.ttf'), weight: '100 900' }] },
  { fontFamily: 'Jost', fontDefinitions: [{ path: require('../../assets/fonts/Jost.ttf'), weight: '100 900' }] },
  { fontFamily: 'Roboto', fontDefinitions: [{ path: require('../../assets/fonts/Roboto.ttf'), weight: '100 900' }] },
];

export default function RootLayout() {
  const [fontsLoaded] = useFonts(fontDefinitions);

  if (!fontsLoaded) return null;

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
