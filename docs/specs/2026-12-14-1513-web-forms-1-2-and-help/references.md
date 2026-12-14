# References

## Web Forms 1.2.0

- npm `@getodk/web-forms` 1.2.0 — `dist/index.js` (token block, preset),
  `package.json` (`devDependencies`: `primevue` 4.3.3,
  `@primeuix/themes` 1.0.3; peer `vue ^3.5.44`).
- Source: https://github.com/getodk/central-frontend/tree/v2026.4.0/packages/web-forms
  - `src/components/OdkWebForm.vue` — props, events, autosave (`updated`
    is sent only when the host listens), sticky error banner.
  - `src/odk-theme-preset.ts` — primary scale = `var(--odk-blue-*)`.
  - `src/assets/styles/style.scss`, `odk-design-system.scss` — tokens.
  - `src/components/form-elements/ControlHint.vue` — guidance hint inside
    `.hint`.
  - `src/index.ts` — exports (`DEFAULT_MAP_PROVIDER`, `MapProvider`).
  - `CHANGELOG.md` — 1.1.0, 1.1.1 and 1.2.0 entries.
  - `feature-matrix.json` — Web Forms feature support.

## ODK documents

- https://github.com/getodk/docs at commit
  `984edd06a0debdcdfdd09178ecb1118de5edc389` (2026-12-11), published at
  https://docs.getodk.org/. Copyright Get ODK Inc., CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/).
- XLSForm specification: https://xlsform.org/
- pyxform: https://github.com/XLSForm/pyxform (goldens stay at 4.5.0).

## Code in this repo

- `scripts/verify-webforms-bundle.mjs`, `scripts/webforms-bundle-lib.mjs`
- `scripts/theme-css-lib.mjs`, `src/styles/*`, `src/theme/constants.ts`
- `src/components/preview/PreviewHost.vue`, `src/preview/followSelection.ts`
- `src/help/`, `src/i18n/locales/*/{help,guides,types}.json`,
  `src/core/registry/question-types.ts`, `NOTICE.md`
