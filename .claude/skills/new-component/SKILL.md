---
name: new-component
description: Build one Rupanova registry item (component, animated component or screen) end to end, covering source, registry.json entry, example preview, docs page, checks, commit and status log. Use when the owner types /new-component <name> or asks to add a registry item.
argument-hint: <kebab-name>
---

# New registry item: $ARGUMENTS

Follow `CLAUDE.md` and the coding rules in `docs/PROJECT_BRIEF.md`. If `$ARGUMENTS` is empty, ask for the name and stop.

## 1. Plan (wait for approval)

Decide the group:
- `components/` for a basic component (Phase 1)
- `animated/` for an animated component (Phase 2)
- `screens/` for a full screen (Phase 3)

Then present:
- **Props:** names, types, defaults, and `className` passthrough
- **Variants and sizes:** the single `cva` variants map
- **States:** disabled, loading, error, pressed, focused, as relevant
- **Accessibility:** `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, and a touch target of at least 44 pt
- **Dependencies:** npm `dependencies`, plus `registryDependencies` on other items
- **Animated items:** which values animate, on the UI thread, plus the reduced-motion fallback
- **Screens:** the callback props (`onSubmit`, …) and the registry components used
- **Files:** the list of files to touch (see steps 2–5)
- **Open questions:** anything unclear. Ask, don't guess.

Look up uncertain library APIs with context7 or the Expo MCP. Wait for the owner's approval before writing.

## 2. Write the item

`registry/<group>/$ARGUMENTS.tsx`:
- Start the file with a short comment on what to customise.
- Export the component and its `<Name>Props` type.
- Use NativeWind `className` and theme tokens only, with no hex values.
- Make it work in light and dark.
- No business logic, network calls or app-specific code. TypeScript strict, no `any`.

## 3. Registry entry

Add an item to `registry/registry.json` using the shadcn schema:
- `name`, `type`, `title`, `description`
- `files` (`path` and `type`)
- `dependencies`, `registryDependencies`, `categories`

Type values:
- `registry:ui` for components and animated components
- `registry:block` for screens

## 4. Preview screen

Add a screen in `apps/example`, following the existing expo-router layout, and link it from the home list:
- Show every variant, size and state.
- Make sure it renders correctly with the light/dark toggle.

## 5. Docs page

Write `docs/components/$ARGUMENTS.md` with:
- A one-line description
- Install: `npx rupanova add $ARGUMENTS`
- A props table (name, type, default, description)
- A usage example
- Accessibility notes

## 6. Verify

- Run `pnpm lint` and `pnpm typecheck`, and fix every error.
- If the Expo dev server is running, take a screenshot of the preview in light and dark through the Expo MCP.
- If possible, check that `npx rupanova add $ARGUMENTS --local` works in a fresh Expo app. If you can't, say so in the report.

## 7. Finish

- Commit with `feat(registry): add $ARGUMENTS`.
- Add a newest-first row to the status log in `docs/PROJECT_BRIEF.md` and commit it.
- Report back:
  - What was built
  - Each definition-of-done box, ticked or not
  - Anything skipped
