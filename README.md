# rupanova
Copy-paste React Native UI components, animated components and ready-made screens, added with one CLI command.

> Early development. The CLI is not published yet.

## Develop

Needs Node 22.13+ and pnpm 12.

```sh
pnpm install
pnpm --filter example start   # scan the QR code with Expo Go
pnpm lint
pnpm typecheck
```

| Path | What |
| --- | --- |
| `packages/core` | `@rupanova/core`: theme tokens, Tailwind preset, `ThemeProvider`, `useTheme`, `cn()` |
| `packages/cli` | `rupanova` CLI (`init`, `add`) |
| `registry/` | Component source that the CLI copies into apps |
| `apps/example` | Expo app with a preview screen per component |

MIT licensed.
