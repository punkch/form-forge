# Web Forms 1.2.0 and current help — Plan

## Part 1: Web Forms 1.2.0

1. `pnpm add @getodk/web-forms@1.2.0 vue@^3.5.47` (peer `^3.5.44`). Read the installed
   `package.json`: the PrimeVue and `@primeuix/themes` pins stay.
2. `pnpm verify:webforms` shows the drift. Copy the 1.2.0 `:root` token block
   into `src/styles/odk-tokens.css`.
3. `src/styles/odk-preset.ts`: primary scale = `var(--odk-blue-N)`; add
   `ODK_BLUE` and `ODK_PRIMARY_HEX`.
4. `scripts/webforms-bundle-lib.mjs`: `extractPrimaryScale` reads the
   `odkThemePreset` primary object (no hex anchor). The verify script and
   `theme-parity.spec.ts` compare the scale and `ODK_BLUE` with the bundle.
5. `scripts/theme-css-lib.mjs`: blue uses `ODK_PRIMARY_HEX`; the AA clamp also
   sets the two new background aliases. `pnpm generate:theme`.
6. `src/styles/builder.css`: the `:root[data-ff-accent]` alias rule.
   `builder-contrast.css`: the new aliases follow `--p-primary-color`.
7. Blue accent swatch `#0a80a3` in `src/theme/constants.ts` and `index.html`.
8. `src/types/getodk-web-forms.d.ts`: new props, events and the
   `DEFAULT_MAP_PROVIDER` export.
9. `src/components/preview/PreviewHost.vue`: hint text without guidance;
   new reason for `contain: layout`.
10. Full checks, plus a visual pass of the preview (light, dark, purple, blue,
    a range question, a guidance hint).

## Part 2: help and type data

1. Compare each entry of `help.json`, `guides.json`, `types.json`,
   `src/help/content.ts` and `question-types.ts` with the ODK documents.
2. Correct old text. Write new text in the plain style of the repo. Keep en,
   fr and es in step.
3. For each new item of the ODK documents: add it to the type data only when
   the writer already writes it, pyxform 4.5.0 writes the same, and a test
   proves the round-trip. Otherwise: help text only.
4. `NOTICE.md`, README and the in-app credit: Get ODK Inc., CC BY 4.0, source,
   commit, date, changes made.

## Checks

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`,
`pnpm verify:webforms`, `pnpm build`, `pnpm check:bundle`, `pnpm test:e2e`,
`pnpm audit:a11y --url <local preview>`.
