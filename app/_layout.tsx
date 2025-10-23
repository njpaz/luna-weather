import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, Dispatch, SetStateAction, useState } from 'react';
import { Device, RootStackParamList } from '@/constants/types';
import { createStackNavigator } from '@react-navigation/stack';
import IndexScreen from './index';
import WeatherScreen from './weather';

export const DeviceContext = createContext<{ currentDevice: Device | undefined, setCurrentDevice: Dispatch<SetStateAction<Device | undefined>>} | null>(null);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [currentDevice, setCurrentDevice] = useState<Device | undefined>();

  const RootStack = createStackNavigator<RootStackParamList>();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <DeviceContext value={{ currentDevice, setCurrentDevice }}>
        <RootStack.Navigator>
          <RootStack.Screen name="index" options={{ title: "Luna Weather" }} component={IndexScreen} />
          {/* @ts-ignore */}
          <RootStack.Screen name="weather" options={{ title: "Latest Observations" }} component={WeatherScreen} />
        </RootStack.Navigator>
      </DeviceContext>
    </ThemeProvider>
  );
}
