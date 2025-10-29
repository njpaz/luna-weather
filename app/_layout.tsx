import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { createContext, useMemo, useState } from 'react';
import { AppContext, Device, RootStackParamList, TemperatureEnum } from '@/constants/types';
import { createStackNavigator } from '@react-navigation/stack';
import IndexScreen from './index';
import WeatherScreen from './weather';
import { DarkTheme } from '@/theme/DarkTheme';
import SettingsScreen from './settings';
import { SettingsContext } from '@/utils/SettingsContext';
import { Button } from 'react-native-paper';

export const DeviceContext = createContext<AppContext | null>(null);

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [currentDevice, setCurrentDevice] = useState<Device | undefined>();
  const [temperature, setTemperature] = useState<TemperatureEnum>(TemperatureEnum.F);
  const isDark = useMemo(() => colorScheme === 'dark', [colorScheme]);

  const RootStack = createStackNavigator<RootStackParamList>();

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <DeviceContext value={{ currentDevice, setCurrentDevice }}>
        <SettingsContext value={{ temperature, setTemperature }}>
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
        </SettingsContext>
      </DeviceContext>
    </ThemeProvider>
  );
}
