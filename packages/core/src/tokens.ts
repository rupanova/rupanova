// Rupanova design tokens: the single source of truth for theme values.
// Rebrand by editing the colour channels below ("R G B", 0–255).

export type ColorScheme = 'light' | 'dark';

const light = {
  background: '255 255 255',
  foreground: '9 9 11',
  card: '255 255 255',
  'card-foreground': '9 9 11',
  muted: '244 244 245',
  'muted-foreground': '113 113 122',
  primary: '124 58 237',
  'primary-foreground': '255 255 255',
  secondary: '244 244 245',
  'secondary-foreground': '24 24 27',
  accent: '244 244 245',
  'accent-foreground': '24 24 27',
  destructive: '220 38 38',
  'destructive-foreground': '255 255 255',
  border: '228 228 231',
  input: '228 228 231',
  ring: '124 58 237',
};

export type ColorToken = keyof typeof light;

const dark: Record<ColorToken, string> = {
  background: '9 9 11',
  foreground: '250 250 250',
  card: '24 24 27',
  'card-foreground': '250 250 250',
  muted: '39 39 42',
  'muted-foreground': '161 161 170',
  primary: '167 139 250',
  'primary-foreground': '24 24 27',
  secondary: '39 39 42',
  'secondary-foreground': '250 250 250',
  accent: '39 39 42',
  'accent-foreground': '250 250 250',
  destructive: '239 68 68',
  'destructive-foreground': '250 250 250',
  border: '39 39 42',
  input: '39 39 42',
  ring: '167 139 250',
};

export const colors: Record<ColorScheme, Record<ColorToken, string>> = { light, dark };

export const colorTokens = Object.keys(light) as ColorToken[];

/** Corner radius in points. */
export const radius = { sm: 6, md: 10, lg: 14, xl: 20 };

/** Extra spacing in points; `touch` is the minimum touch target. */
export const spacing = { touch: 44 };

/** Font size and line height in points, so sizes don't depend on NativeWind's rem setting. */
export const typography = {
  xs: [12, 16],
  sm: [14, 20],
  base: [16, 24],
  lg: [18, 28],
  xl: [20, 28],
  '2xl': [24, 32],
  '3xl': [30, 36],
} as const;
