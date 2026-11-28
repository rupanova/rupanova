# Rupanova

Open-source, copy-paste React Native UI library (shadcn/ui-style). Users run `npx rupanova add <name>` and own the copied source.
Edge: animated components by default + ready-made screens + copy-paste CLI.

**Always read `docs/PROJECT_BRIEF.md` for full context.** Work only on the current phase in its status log, and update that log after each task.

Use context7 for library docs and the Expo MCP for Expo questions when available. Don't guess library APIs.

## Locked decisions (ask before changing)

| Decision | Value |
| --- | --- |
| Licence | MIT |
| Language | TypeScript, strict mode, no `any` |
| Framework | React Native + Expo (Expo first, bare RN later) |
| Platforms | Android and iOS (no web) |
| Styling | NativeWind (Tailwind classes) + theme tokens |
| Theming | Light and dark from day one |
| Animation | react-native-reanimated + react-native-gesture-handler |
| Distribution | npm core `@rupanova/core` + CLI `rupanova` that copies source |
| Monorepo | pnpm workspaces + Turborepo |
| Dev machine | Windows: use PowerShell-compatible commands and Windows-safe paths |

## Repo structure

```
packages/core/        @rupanova/core: theme tokens, cn(), useTheme, animation presets
packages/cli/         rupanova CLI: init, add (later list, diff)
registry/components/  Phase 1 basic components
registry/animated/    Phase 2 animated components
registry/screens/     Phase 3 full screens
registry/registry.json  shadcn registry schema
apps/example/         Expo + expo-router app, one preview screen per item
apps/docs/            docs site (Phase 4)
docs/components/      one .md per component
.claude/skills/       project skills (new-component)
```

## Commands

```
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm --filter example start
```

`pnpm lint` and `pnpm typecheck` must pass before every commit.

## Component rules (every registry item)

- One component per file: `registry/<group>/<kebab-name>.tsx`; export the component and its props type.
- Style with NativeWind `className`; accept a `className` prop for overrides.
- Variants and sizes come from one variants map (`class-variance-authority`), never if/else chains.
- Colours, spacing and radius come from theme tokens only. No hard-coded hex. Tokens live in `packages/core/src/tokens.ts` and become classes such as `bg-primary`, `text-muted-foreground`, `rounded-lg` and `min-h-touch`. Use `useTheme().colors` only where `className` can't reach.
- Must look right in light and dark mode.
- Accessible: `accessibilityRole`, `accessibilityLabel`, `accessibilityState`; touch targets ≥ 44 pt.
- Minimal dependencies; list every npm dependency in the registry entry.
- No business logic, network calls or app-specific code.
- Short top-of-file comment explaining what to customise.

**Animated items:** Reanimated worklets on the UI thread (no JS-thread `Animated`); respect `useReducedMotion` with a static fallback; target 60 fps on mid-range Android.

**Screens:** built only from registry components, listed in `registryDependencies`; no navigation/backend assumptions, take callbacks as props (`onSubmit`, `onForgotPassword`).

New items: use `/new-component <name>`.

## CLI

Node + TypeScript, `commander`, `prompts`, `execa`, bundled with `tsup`. Detect npm/pnpm/yarn/bun from the lockfile. Reads `registry.json` from GitHub raw or `--local <path>`, copies files, rewrites imports to the user's alias, installs deps, resolves `registryDependencies` recursively, and never overwrites without `--overwrite`.

## Workflow

- Plan mode for anything touching more than one file or package: list files and wait for approval.
- One branch per task, small commits, pull request to `main`.
- Conventional commits: `feat(registry): add button`, `fix(cli): ...`, `docs: ...`.
- Never publish to npm, push tags or change GitHub settings without the owner's explicit yes.
- Never commit secrets, tokens or `.env` files.
- When stuck after two attempts, stop and explain the problem.

## Definition of done (every item)

- Works in light and dark on Android (Expo Go), and on the iOS simulator if available
- Preview screen shows every variant and state
- `registry.json` entry complete; `npx rupanova add <name> --local` works in a fresh Expo app
- Docs page written
- Lint + typecheck pass; committed; status log updated

## Licensing

All referenced projects (shadcn/ui, Tailwind, NativeWind, React Native Reusables, Reanimated) are MIT. Reuse their ideas and write our own code. If any file is copied, record its copyright line in `THIRD_PARTY_NOTICES.md`. Never use other projects' names or logos to imply endorsement.
