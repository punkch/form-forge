# Standards for this change

- **Pins with reasons** (`docs/product/tech-stack.md`): PrimeVue and
  `@primeuix` must match what `@getodk/web-forms` is built with.
  `pnpm verify:webforms` is the gate.
- **Generated theme CSS**: regenerate with `pnpm generate:theme`; never edit
  `src/styles/generated/*` by hand.
- **No undefined CSS custom properties**: `pnpm lint` runs stylelint. The new
  `--odk-*` tokens come from `odk-tokens.css`.
- **WCAG AA in normal mode, AAA in high contrast**: the ratio tests
  (`theme-generated.spec.ts`, `theme-contrast-ratio.spec.ts`) must pass.
- **Web Forms is never render-blocking**: `pnpm check:bundle` after
  `pnpm build`.
- **Serializer parity with pyxform 4.5.0**: no golden change in this work.
- **UI strings only through vue-i18n**; en, fr and es keep the same keys.
- **Text style**: help text is plain and short; it is our own text, adapted
  from the ODK documents (CC BY 4.0), not copied sentences.
- **Conventional commits** (release-please).
