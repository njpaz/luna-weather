import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from "expo-router";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, Dispatch, SetStateAction, useState } from 'react';
import { Device } from '@/constants/types';

export const DeviceContext = createContext<{ currentDevice: Device | undefined, setCurrentDevice: Dispatch<SetStateAction<Device | undefined>>} | null>(null);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [currentDevice, setCurrentDevice] = useState<Device | undefined>();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <DeviceContext value={{ currentDevice, setCurrentDevice }}>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Luna Weather" }} />
          <Stack.Screen name="weather" options={{ title: "Latest Observations" }} />
        </Stack>
      </DeviceContext>
    </ThemeProvider>
  );
}
