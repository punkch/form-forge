import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

/**
 * Byte-identical to the odkThemePreset bundled inside @getodk/web-forms 1.2.0
 * (ODK blue primary scale + slate surfaces). Keeping the host preset identical
 * makes the duplicate :root { --p-* } injections idempotent, so the bundled
 * PrimeVue inside web-forms cannot cause visual drift.
 * Guarded by tests/unit/theme-parity.spec.ts.
 *
 * Since 1.2.0 the scale points at the `--odk-blue-*` tokens (odk-tokens.css),
 * shifted one step: primary 500 is blue-600, and 900 and 950 are both
 * blue-950.
 */
export const ODK_PRIMARY_SCALE = {
  50: 'var(--odk-blue-100)',
  100: 'var(--odk-blue-200)',
  200: 'var(--odk-blue-300)',
  300: 'var(--odk-blue-400)',
  400: 'var(--odk-blue-500)',
  500: 'var(--odk-blue-600)',
  600: 'var(--odk-blue-700)',
  700: 'var(--odk-blue-800)',
  800: 'var(--odk-blue-900)',
  900: 'var(--odk-blue-950)',
  950: 'var(--odk-blue-950)',
} as const

/** The `--odk-blue-*` values of odk-tokens.css (parity-checked against the bundle). */
export const ODK_BLUE = {
  50: '#eef8fb',
  100: '#d5eef5',
  200: '#abdcea',
  300: '#75c3da',
  400: '#3aa5c5',
  500: '#1592b6',
  600: '#0a80a3',
  700: '#086c8a',
  800: '#075a73',
  900: '#064a5e',
  950: '#03303d',
} as const

/**
 * ODK_PRIMARY_SCALE with each `var(--odk-blue-N)` resolved to its hex value.
 * Build-time contrast math (scripts/theme-css-lib.mjs) needs hex values, and
 * Node cannot resolve `var()`.
 */
export const ODK_PRIMARY_HEX = Object.fromEntries(
  Object.entries(ODK_PRIMARY_SCALE).map(([step, ref]) => {
    const blue = Number(/--odk-blue-(\d+)/.exec(ref)?.[1]) as keyof typeof ODK_BLUE
    return [step, ODK_BLUE[blue]]
  })
) as Record<keyof typeof ODK_PRIMARY_SCALE, string>

/**
 * Slate ramp shared by both schemes. In light it makes builder surfaces slate-
 * tinted (matching web-forms); in dark it is the base for the generated dark
 * theme so dark surfaces stay in the ODK slate family rather than Aura's zinc.
 */
const SLATE_SURFACE = {
  0: '#ffffff',
  50: '{slate.50}',
  100: '{slate.100}',
  200: '{slate.200}',
  300: '{slate.300}',
  400: '{slate.400}',
  500: '{slate.500}',
  600: '{slate.600}',
  700: '{slate.700}',
  800: '{slate.800}',
  900: '{slate.900}',
  950: '{slate.950}',
} as const

export const odkPreset = definePreset(Aura, {
  semantic: {
    primary: ODK_PRIMARY_SCALE,
    colorScheme: {
      light: {
        surface: SLATE_SURFACE,
      },
      /**
       * Curated dark surfaces (slate, not Aura zinc). This block is PROVABLY
       * INERT at runtime: both this app and @getodk/web-forms install PrimeVue
       * with `darkModeSelector: false`, so PrimeVue never emits any dark rules
       * and the runtime `:root { --p-* }` output stays byte-identical to the
       * web-forms bundle (guarded by theme-parity.spec.ts + verify:webforms).
       * It exists solely to feed scripts/generate-theme-css.mjs, which turns it
       * into the committed src/styles/generated/theme-dark.css. Dark theming is
       * delivered by that static CSS (selector `:root[data-ff-theme="dark"]`),
       * never by flipping the runtime dark mode. See the theming spec.
       */
      dark: {
        surface: SLATE_SURFACE,
      },
    },
  },
})
