import rupanova from '@rupanova/core/tailwind-preset';
import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}', '../../registry/**/*.{ts,tsx}'],
  // nativewind/preset ships CommonJS types only, so it can't be imported.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  presets: [require('nativewind/preset'), rupanova],
} satisfies Config;
