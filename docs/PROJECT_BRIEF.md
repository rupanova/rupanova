# RUPANOVA — Project Brief for Claude Code

Nov 28, 2026 · @ITChintan

## How to use this file

This file is the single source of truth for Rupanova. It lives at `docs/PROJECT_BRIEF.md` in the repo and is written for Claude Code.

**Claude Code, when you read this file:**

1. Treat the decisions in "Project summary" as locked. Ask before changing any of them.
2. If `CLAUDE.md` or `.claude/skills/new-component/SKILL.md` don't exist yet, run the bootstrap tasks in "First session" before anything else.
3. Find the current phase in the status log at the end, and work only on that phase.
4. Start every multi-file task in plan mode, list the files you will touch, and wait for approval.
5. After finishing a task, update the status log at the end of this file and commit.

**Owner's first prompt each session:** `Read docs/PROJECT_BRIEF.md and continue from the status log.`

## Project summary and locked decisions

Rupanova is an open-source, copy-paste React Native UI library: developers run `npx rupanova add <name>` and the component's source is copied into their app, where they own and edit it, like shadcn/ui.

Its edge over existing libraries: animated components by default, ready-made full screens, and a copy-paste CLI, together in one library. Closest existing project: React Native Reusables (study it; don't clone it).

| Decision | Value |
| --- | --- |
| Name | Rupanova (Sanskrit *rupa* "form" + Latin *nova* "new") |
| Owner | Chintan (GitHub org `rupanova`, npm user `chintan_it`) |
| Repo | https://github.com/rupanova/rupanova (public, `main` branch) |
| npm | Scope `@rupanova` (org created); CLI package `rupanova` (unpublished) |
| Licence | MIT |
| Language | TypeScript, strict mode |
| Framework | React Native with Expo; Expo first, bare React Native later |
| Platforms | Android and iOS (no web for now) |
| Styling | NativeWind (Tailwind classes) + theme tokens |
| Theming | Light and dark from day one |
| Animation | react-native-reanimated; gestures via react-native-gesture-handler |
| Distribution | Small npm core package + shadcn-style CLI that copies source |
| Monorepo | pnpm workspaces + Turborepo |
| Owner's dev machine | Windows (use PowerShell-compatible commands) |

## Repository structure

One monorepo; every package and app below lives in it.

```
rupanova/
├── packages/
│   ├── core/            # @rupanova/core: theme tokens, cn(), useTheme, animation presets (npm)
│   └── cli/             # rupanova: init, add (later list, diff, update) (npm)
├── registry/
│   ├── components/      # Phase 1: button.tsx, input.tsx, ...
│   ├── animated/        # Phase 2: animated-button.tsx, ...
│   ├── screens/         # Phase 3: login-screen.tsx, ...
│   └── registry.json    # shadcn registry schema
├── apps/
│   ├── example/         # Expo app (expo-router): one preview screen per item
│   └── docs/            # docs site (Phase 4)
├── docs/
│   ├── PROJECT_BRIEF.md # this file
│   └── components/      # one .md per component (feeds the docs site)
├── .claude/skills/      # project skills (new-component)
├── CLAUDE.md
├── turbo.json
├── pnpm-workspace.yaml
├── LICENSE, README.md, CONTRIBUTING.md, THIRD_PARTY_NOTICES.md
└── .github/workflows/   # CI: lint, typecheck, test; release
```

| Package | npm name | Published |
| --- | --- | --- |
| packages/core | `@rupanova/core` | End of Phase 1 (0.1.0) |
| packages/cli | `rupanova` | End of Phase 1 (0.1.0) |
| apps/example | private | Never |
| apps/docs | private | Never (deployed as a website) |

## Coding rules and component standards

Every registry item must follow these rules; they keep copied code easy for users to read and change.

**Components**

- One component per file: `registry/<group>/<kebab-name>.tsx`; export the component and its props type.
- Style with NativeWind `className`; accept a `className` prop so users can override.
- Variants and sizes come from a single variants map (e.g. `class-variance-authority`), never if/else chains.
- Colours, spacing and radius come from theme tokens only; no hard-coded hex values.
- Must look right in light and dark mode.
- Accessible: `accessibilityRole`, `accessibilityLabel`, `accessibilityState`; touch targets at least 44 pt.
- Keep dependencies minimal; list every npm dependency in the registry entry.
- No business logic, network calls or app-specific code.
- Short comment at the top explaining what to customise.

**Animated items (Phase 2)**

- Reanimated worklets on the UI thread; no JS-thread `Animated` API.
- Respect reduced-motion (`useReducedMotion`) with a non-animated fallback.
- Target 60 fps on a mid-range Android phone.

**Screens (Phase 3)**

- Built only from registry components; list them in `registryDependencies`.
- No navigation or backend assumptions: take callbacks as props (`onSubmit`, `onForgotPassword`).

**General**

- TypeScript strict; no `any`.
- ESLint + Prettier clean; `pnpm lint` and `pnpm typecheck` pass before every commit.
- Conventional commits: `feat(registry): add button`, `fix(cli): ...`, `docs: ...`.

## Registry and CLI specification

The registry describes every item; the CLI reads it and copies files into the user's app.

**registry.json** follows the shadcn registry schema (https://ui.shadcn.com/schema/registry.json). Example item:

```json
{
  "name": "login-screen",
  "type": "registry:block",
  "title": "Login Screen",
  "description": "Email + password login with validation.",
  "files": [{ "path": "registry/screens/login-screen.tsx", "type": "registry:component" }],
  "dependencies": ["react-native-reanimated"],
  "registryDependencies": ["button", "input", "text"],
  "categories": ["screens", "auth"]
}
```

**CLI commands**

| Command | Behaviour | Phase |
| --- | --- | --- |
| `npx rupanova init` | Detect Expo; install `@rupanova/core`, nativewind, reanimated, gesture-handler; create `rupanova.config.json` (components path, import alias); check NativeWind is configured | 1 |
| `npx rupanova add <names...>` | Fetch registry.json from GitHub raw (or `--local <path>`); copy files to the components path; rewrite imports to the user's alias; install npm deps; add `registryDependencies` recursively; never overwrite without `--overwrite` | 1 |
| `npx rupanova list` | Show items by category | 2 |
| `npx rupanova diff <name>` | Compare a local copy with the latest registry version | 3 |

**CLI tech:** Node + TypeScript, `commander` for commands, `prompts` for interactive choice, `execa` to run the package manager, bundled with `tsup`. Detect npm, pnpm, yarn or bun from the lockfile. Must work on Windows paths.

## Phases

Five phases; finish each one's exit criteria before starting the next. Build each item with `/new-component <name>`.

### Phase 0 — Foundation

- pnpm + Turborepo monorepo with `turbo.json`, shared tsconfig, ESLint, Prettier.
- `packages/core`: theme tokens (colours, spacing, radius, typography) for light and dark; `cn()`; `useTheme`.
- `apps/example`: Expo + expo-router + NativeWind + Reanimated + Gesture Handler; home screen listing items; light/dark toggle.
- Empty `registry/registry.json`; `packages/cli` skeleton.
- GitHub Actions: lint + typecheck on every pull request.

**Exit:** `pnpm install` and `pnpm --filter example start` work on Windows; the app opens in Expo Go with a working theme toggle.

### Phase 1 — Basic components + CLI

Build in this order: Text → Button → **CLI init + add** → Input → Card → Accordion → Checkbox and Switch → Tabs → Avatar and Badge → Toast (with `useToast`) → Modal and bottom sheet.

- Button: primary, secondary, outline, ghost, destructive; sm/md/lg; loading; disabled; icon slot.
- Input: label, placeholder, helper and error text, disabled, secure entry.

**Exit:** in a fresh Expo app outside the monorepo, `npx rupanova init` then `npx rupanova add button input card` works. Publish `@rupanova/core` and `rupanova` 0.1.0.

### Phase 2 — Animated components

Animated button (press scale + ripple), shimmer skeleton, animated tabs indicator, swipeable card, animated counter, floating action menu, parallax header, animated accordion. Add `list` command.

**Exit:** every item runs smoothly on a mid-range Android phone and respects reduced motion. Release 0.2.0.

### Phase 3 — Ready-made screens

Login and sign-up, onboarding carousel, profile, settings, checkout, chat, empty and error states. Add `diff` command.

**Exit:** each screen installs with one `add` command and pulls in its components automatically. Release 0.3.0.

### Phase 4 — Launch and community

Docs site with live previews or recorded GIFs, README with demo GIF, CONTRIBUTING.md, issue templates, "good first issue" labels, Changesets for releases, npm trusted publishing from GitHub Actions, launch posts.

**Exit:** 1.0.0 released; docs site live.

## First session: bootstrap tasks

Claude Code, do these once, in plan mode first, then commit each on branch `setup/bootstrap`.

1. **Create `CLAUDE.md`** (under 150 lines) summarising: locked decisions, repo structure, coding rules, commands (`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm --filter example start`), and "Always read docs/PROJECT_BRIEF.md for full context." Add: "Use context7 for library docs and the Expo MCP for Expo questions when available."
2. **Create `.claude/skills/new-component/SKILL.md`** that, given a name in `$ARGUMENTS`:
   - plans props, variants, states and accessibility, and asks about anything unclear;
   - writes the item in the right `registry/` folder following the coding rules;
   - adds its `registry.json` entry;
   - adds a preview screen in `apps/example` showing all variants in light and dark;
   - adds `docs/components/<name>.md` (install command, props table, example);
   - runs lint and typecheck, fixes errors, screenshots via Expo MCP if the dev server runs;
   - commits `feat(registry): add <name>` and updates the status log.
3. **Check MCP servers** with `/mcp`. If `expo` or `context7` is missing, tell the owner to run:
   - `claude mcp add --transport http expo https://mcp.expo.dev/mcp`
   - `claude mcp add --transport http context7 https://mcp.context7.com/mcp`
4. **Study references** before planning Phase 0: React Native Reusables repo structure and CLI (https://github.com/founded-labs/react-native-reusables) and the shadcn registry docs (https://ui.shadcn.com/docs/registry). Summarise what to reuse in five bullets.
5. **Start Phase 0** in plan mode: list every file to create, versions from Expo MCP, and decisions needed from the owner.

## Workflow rules

- Plan mode for anything touching more than one file or package; wait for approval.
- Work on a branch per task; small commits; open a pull request to `main` when the task is done.
- Never publish to npm, push tags or change GitHub settings without the owner's explicit yes.
- Never commit secrets, tokens or `.env` files.
- If a library API is uncertain, look it up with context7 or Expo MCP instead of guessing.
- When stuck after two attempts, stop and explain the problem to the owner.

## Definition of done (every item)

- [ ] Works in light and dark on Android (Expo Go) and iOS simulator if available
- [ ] Preview screen shows every variant and state
- [ ] `registry.json` entry complete; `npx rupanova add <name> --local` works in a fresh Expo app
- [ ] Docs page written
- [ ] Lint and typecheck pass; committed; status log updated

## Licensing

Rupanova is MIT. shadcn/ui, Tailwind CSS, NativeWind, React Native Reusables and Reanimated are MIT too: reuse ideas and patterns freely, write Rupanova's own components, and if any file is copied, keep its copyright line in `THIRD_PARTY_NOTICES.md`. Don't use other projects' names or logos to imply endorsement.

## References

- shadcn registry docs: https://ui.shadcn.com/docs/registry
- React Native Reusables: https://github.com/founded-labs/react-native-reusables
- Expo MCP: https://docs.expo.dev/mcp
- Context7: https://github.com/upstash/context7
- Turborepo React Native starter: `npx create-turbo@latest -e with-react-native-web`
- Claude Code docs: https://code.claude.com/docs

## Reference study: what to reuse (bootstrap task 4)

- **Theming, like shadcn:** HSL CSS variables under `:root` and `.dark:root` in `global.css`, mapped into `tailwind.config.js` colours with `presets: [require('nativewind/preset')]`. Set `inlineRem: 16` in `metro.config.js`. A TS mirror in `lib/theme.ts` for non-className uses such as the navigation theme. Our `@rupanova/core` tokens should produce exactly this.
- **Component pattern:** `cva` variants plus `cn()` (clsx + tailwind-merge), over plain `Pressable`. A second `cva` for the label is passed through a `TextClassContext` provider, so a `<Text>` inside a `<Button>` inherits the variant's text style. Build Text first; it is the foundation that Button relies on.
- **Own CLI, shadcn-compatible data:** RNR ships its own CLI (`init`, `add`, `doctor`) rather than wrapping the shadcn CLI, and keeps a shadcn-style `components.json` for aliases. We do the same (`rupanova.config.json`). A `doctor`-style check of NativeWind, Metro and aliases is worth adding to `init`.
- **Registry schema:** the root `registry.json` has `$schema`, `name`, `homepage` and `items`. Each item has `name`, `type`, `title`, `description`, `dependencies` (supports `name@version`), `registryDependencies`, `files[]` (`path`, `type`, `target`), `categories`, `docs` and `meta`. Use `registry:ui` for components and `registry:block` for screens. `registryDependencies` can hold bare names, URLs or `owner/repo/item`; we resolve bare names inside our own registry.
- **Monorepo shape:** pnpm + Turborepo, with `apps/{cli,docs,showcase}` and `packages/registry/src/{nativewind,uniwind}`. Our brief's split (`packages/cli` published, `registry/` at root, `apps/example`) is equivalent. Portals (`@rn-primitives/portal` + `<PortalHost />`) are worth reusing later for Toast, Modal and bottom sheet.

## Status log

Claude Code updates this table after each task, newest first.

| Date | Phase | Done | Next |
| --- | --- | --- | --- |
| 2026-11-28 | 0 | Foundation built (`phase-0/foundation`): pnpm (hoisted) + Turborepo, ESLint 9 flat (`eslint-config-expo`), Prettier, strict TS; `@rupanova/core` (tokens, Tailwind preset, `ThemeProvider` via NativeWind `vars()`, `useTheme`, `cn`); CLI skeleton (commander + tsup); empty registry; `apps/example` on Expo SDK 58 + NativeWind 4.2.7 + expo-router with home list and theme toggle; CI lint + typecheck. Android bundle, lint, typecheck and expo-doctor pass | Owner: run the app in Expo Go and test the toggle (Phase 0 exit). Then Phase 1: Text |
| 2026-11-28 | Setup | Bootstrap: `CLAUDE.md`, `.claude/skills/new-component/SKILL.md`, Expo MCP added (needs login), reference study above | Owner: restart session and log in to Expo + context7 MCP. Then bootstrap task 5: Phase 0 plan |
| 2026-11-28 | Setup | GitHub org + repo `rupanova/rupanova` (MIT, README, Node .gitignore); npm org `@rupanova`; Expo account; repo cloned on Windows | Bootstrap tasks, then Phase 0 |
