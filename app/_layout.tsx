import { AccessibilityProvider } from '@/contexts/AccessibilityContext';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <AccessibilityProvider>
      <ProfileProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="ai-haircut/try-on" />
          <Stack.Screen name="booking/customer-form" />
          <Stack.Screen name="booking/select-barber" />
          <Stack.Screen name="booking/select-datetime" />
          <Stack.Screen name="booking/select-professional" />
          <Stack.Screen name="booking/services" />
          <Stack.Screen name="establishment/[id]" />
          <Stack.Screen name="profile/index" />
        </Stack>
      </ProfileProvider>
    </AccessibilityProvider>
  );
}
