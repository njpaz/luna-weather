import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, useState } from 'react';
import { AppContext, Device, RootStackParamList } from '@/constants/types';
import { createStackNavigator } from '@react-navigation/stack';
import IndexScreen from './index';
import WeatherScreen from './weather';
import { DarkTheme } from '@/theme/DarkTheme';
import { Button } from '@react-navigation/elements';
import SettingsScreen from './settings';

export const DeviceContext = createContext<AppContext | null>(null);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [currentDevice, setCurrentDevice] = useState<Device | undefined>();

  const RootStack = createStackNavigator<RootStackParamList>();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <DeviceContext value={{ currentDevice, setCurrentDevice }}>
        <RootStack.Navigator>
          <RootStack.Screen
            name="index"
            options={({ navigation }) => ({
              title: "Luna Weather",
              headerRight: () => (
                <Button onPress={() => navigation.navigate('Settings')}>Info</Button>
              ),
            })}
            component={IndexScreen}
          />
          {/* @ts-ignore */}
          <RootStack.Screen name="Weather" options={{ title: "Latest Observations" }} component={WeatherScreen} />
          <RootStack.Screen name="Settings" component={SettingsScreen} />
        </RootStack.Navigator>
      </DeviceContext>
    </ThemeProvider>
  );
}
