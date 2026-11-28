import { useColorScheme, vars } from 'nativewind';
import { View, type ViewProps } from 'react-native';

import { colors, type ColorScheme, type ColorToken } from './tokens';

const toVars = (scheme: ColorScheme) =>
  vars(Object.fromEntries(Object.entries(colors[scheme]).map(([name, rgb]) => [`--${name}`, rgb])));

const themeVars = { light: toVars('light'), dark: toVars('dark') };

const rgbColors = (scheme: ColorScheme) =>
  Object.fromEntries(
    Object.entries(colors[scheme]).map(([name, rgb]) => [name, `rgb(${rgb})`]),
  ) as Record<ColorToken, string>;

const resolvedColors = { light: rgbColors('light'), dark: rgbColors('dark') };

/** Wrap your app root once. It sets the theme's CSS variables for the current colour scheme. */
export function ThemeProvider({ style, ...props }: ViewProps) {
  const { colorScheme } = useColorScheme();
  return <View style={[{ flex: 1 }, themeVars[colorScheme ?? 'light'], style]} {...props} />;
}

/** Current scheme, setters, and resolved colours for places className can't reach (icons, StatusBar). */
export function useTheme() {
  const { colorScheme, setColorScheme, toggleColorScheme } = useColorScheme();
  const scheme: ColorScheme = colorScheme ?? 'light';
  return {
    colorScheme: scheme,
    isDark: scheme === 'dark',
    setColorScheme,
    toggleColorScheme,
    colors: resolvedColors[scheme],
  };
}
