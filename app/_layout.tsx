import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, useState } from 'react';
import { AppContext, Device, RootStackParamList } from '@/constants/types';
import { createStackNavigator } from '@react-navigation/stack';
import IndexScreen from './index';
import WeatherScreen from './weather';
import { DarkTheme } from '@/theme/DarkTheme';

export const DeviceContext = createContext<AppContext | null>(null);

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
