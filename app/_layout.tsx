import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, useEffect, useMemo, useState } from 'react';
import { AppContext, Device, RootStackParamList } from '@/constants/types';
import { createStackNavigator } from '@react-navigation/stack';
import IndexScreen from './index';
import WeatherScreen from './weather';
import { DarkTheme } from '@/theme/DarkTheme';
import SettingsScreen from './settings';
import { Button } from 'react-native-paper';
import { getItem, setItem } from '@/utils/AsyncStorage';
import { defaultSettings } from '@/constants/defaults';

export const DeviceContext = createContext<AppContext | null>(null);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [currentDevice, setCurrentDevice] = useState<Device | undefined>();
  const isDark = useMemo(() => colorScheme === 'dark', [colorScheme]);

  const RootStack = createStackNavigator<RootStackParamList>();

  useEffect(() => {
    defaultSettings.forEach(async ([key, defaultValue]) => {
      const value = await getItem(key);

      if (!value) {
        await setItem(key, defaultValue);
      }
    });
  }, []);

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <DeviceContext value={{ currentDevice, setCurrentDevice }}>
        <RootStack.Navigator>
          <RootStack.Group screenOptions={({ navigation }) => ({
            headerRight: () => (
              <Button icon="cog" textColor={isDark ? "white" : "black"} onPress={() => navigation.navigate('Settings')}>Settings</Button>
            ),
          })}>
            <RootStack.Screen
              name="index"
              options={{ title: "Luna Weather" }}
              component={IndexScreen}
            />
            {/* @ts-ignore */}
            <RootStack.Screen name="Weather" options={{ title: "Latest Observations" }} component={WeatherScreen} />
            <RootStack.Screen name="Settings" options={{ headerRight: undefined }} component={SettingsScreen} />
          </RootStack.Group>
        </RootStack.Navigator>
      </DeviceContext>
    </ThemeProvider>
  );
}
