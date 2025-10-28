import { DarkTheme as NativeDarkTheme, Theme } from '@react-navigation/native';

export const DarkTheme: Theme = {
  ...NativeDarkTheme,
  colors: {
    ...NativeDarkTheme.colors,
    background: 'rgb(18, 18, 18)'
  },
};
