// Tailwind preset that maps Rupanova tokens to classes: bg-primary, text-muted-foreground, rounded-lg, min-h-touch, ...
// Colour values come from CSS variables set by <ThemeProvider>, so light/dark switch at runtime.
import type { Config } from 'tailwindcss';

import { colorTokens, radius, spacing, typography } from './tokens';

const px = (scale: Record<string, number>) =>
  Object.fromEntries(Object.entries(scale).map(([key, value]) => [key, `${value}px`]));

const preset = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: Object.fromEntries(
        colorTokens.map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`]),
      ),
      borderRadius: px(radius),
      spacing: px(spacing),
      minHeight: px(spacing),
      minWidth: px(spacing),
      fontSize: Object.fromEntries(
        Object.entries(typography).map(([key, [size, lineHeight]]) => [
          key,
          [`${size}px`, { lineHeight: `${lineHeight}px` }],
        ]),
      ),
    },
  },
} satisfies Omit<Config, 'content'>;

export default preset;
