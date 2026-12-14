# Web Forms 1.2.0 and current help — Shaping notes

## Scope

Two upgrades in one change:

1. Update the preview engine `@getodk/web-forms` from 1.0.0 to 1.2.0.
2. Update the in-app help and the question-type data to what the ODK
   documents publish now (getodk/docs at commit `984edd0`, 2026-12-11).

## Decisions

- **PrimeVue pins do not change.** Web Forms 1.2.0 is built with
  `primevue` 4.3.3 and `@primeuix/themes` 1.0.3 (its published
  `devDependencies`). These are our pins already.
- **Vue goes to `^3.5.47`.** Web Forms 1.2.0 has the peer `vue ^3.5.44`.
- **The token copy stays byte-identical.** `odk-tokens.css` copies the 1.2.0
  `:root` block: 17 new tokens (the `--odk-blue-*` scale, two primary
  background tokens, `--odk-transition-duration`, three font weights), four
  changed primary aliases, one removed token (`--odk-z-index-feedback-button`).
- **The preset stays byte-identical.** The primary scale of 1.2.0 is
  `var(--odk-blue-N)`, shifted one step (primary 500 = blue-600). The
  generators need hex values, so `odk-preset.ts` also has `ODK_BLUE` and
  `ODK_PRIMARY_HEX` (the same scale, resolved). The parity check compares both
  with the bundle.
- **Accents must still tint the preview.** In 1.2.0 the `--odk-primary-*`
  aliases point at the fixed blue scale. A new `:root[data-ff-accent]` rule in
  `builder.css` points them back at `--p-primary-*`. For the blue accent the
  values are the same as the bundle values.
- **The blue accent is the new ODK blue.** Its swatch and theme colour are now
  `#0a80a3` (blue-600). The contrast generators use the real ODK scale for
  blue, not `palette()` of one colour. Blue now gets an AA clamp in light and
  dark mode, the same as other accents that fail 4.5:1.
- **Follow-selection reads the plain hint only.** In 1.2.0 the hint element
  also holds the guidance hint. `PreviewHost` removes the `<details>` block
  before it reads the hint text.
- **`contain: layout` stays.** The error banner is now `sticky`, but the
  full-screen map and the drawing canvas are still `position: fixed`.
- **Type data gets only what the engine writes now.** The serializer is pinned
  to pyxform 4.5.0 by golden files. An item that needs engine work gets help
  text only.
- **The `enketoSupported` flag keeps its name.** A rename is out of scope.

## Out of scope

- New props of 1.2.0 (`instanceDefaults`, `restoreInstance`, `lastSavedXml`,
  `mapProvider`) and the new events (`languageSelected`, `updated`) are typed
  but not used by the preview.
- Engine (serializer/parser) changes and golden changes.
- Paged forms (`style: pages`): the preview shows one page at a time, so
  follow-selection can only find a question on the current page.
