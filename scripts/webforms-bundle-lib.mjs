/**
 * Shared extraction helpers for the @getodk/web-forms bundle. Used by both
 * scripts/verify-webforms-bundle.mjs (CLI) and tests/unit/theme-parity.spec.ts
 * to detect drift between the bundled ODK design system and our copies in
 * src/styles/odk-tokens.css + src/styles/odk-preset.ts.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)

export const findWebFormsDist = () => {
  // './package.json' is not an exported subpath — resolve via the main entry
  // (…/dist/index.js) and walk up to the package root.
  const entry = require.resolve('@getodk/web-forms')
  const dir = dirname(entry)
  const pkgPath = join(dirname(dir), 'package.json')
  return { dir, pkg: JSON.parse(readFileSync(pkgPath, 'utf8')) }
}

/** Reads dist/index.js plus sibling chunks, concatenated. */
export const readBundleSources = () => {
  const { dir } = findWebFormsDist()
  return readdirSync(dir)
    .filter((f) => f.endsWith('.js'))
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n')
}

/** Extracts the (deduplicated) --odk-* token map from :root blocks. */
export const extractOdkTokens = (source) => {
  const tokens = new Map()
  const blockRe = /:root\s*\{([^}]*--odk-[^}]*)\}/g
  let match
  while ((match = blockRe.exec(source)) !== null) {
    for (const decl of match[1].split(';')) {
      const idx = decl.indexOf(':')
      if (idx === -1) continue
      const name = decl.slice(0, idx).trim()
      const value = decl.slice(idx + 1).trim()
      if (name.startsWith('--odk-')) tokens.set(name, value)
    }
  }
  return tokens
}

/**
 * Extracts the ODK primary scale (50..950) from the bundled `odkThemePreset`
 * (`semantic.primary`). Since web-forms 1.2.0 the values are `var(--odk-blue-N)`
 * references; earlier releases used hex literals. Returns null when the
 * preset cannot be found (extraction broken).
 */
export const extractPrimaryScale = (source) => {
  const anchor = source.indexOf('odkThemePreset')
  if (anchor === -1) return null
  const block = /primary\s*:\s*\{([^}]*)\}/.exec(source.slice(anchor, anchor + 2000))
  if (block === null) return null
  const scale = {}
  const re = /(\d{2,3})\s*:\s*"([^"]+)"/g
  let match
  while ((match = re.exec(block[1])) !== null) {
    scale[match[1]] = match[2].trim()
  }
  return Object.keys(scale).length === 0 ? null : scale
}

/**
 * Reads the `darkModeSelector` web-forms passes when it installs PrimeVue.
 *
 * The install site is `webFormsPlugin.install` doing
 * `use(PrimeVue, { theme: { preset: odkThemePreset, options: { darkModeSelector: !1 } } })`
 * (the bundle minifies `false` to `!1`). We deliberately anchor on `use(PrimeVue`
 * rather than the first `darkModeSelector:` in the source: the @primeuix default
 * preset carries a dead `darkModeSelector: "system"` string elsewhere in the
 * bundle, and matching that would hide a real regression.
 *
 * Returns a normalized string — `'false'` for `!1`/`false`, `'true'` for
 * `!0`/`true`, or the unquoted string literal (e.g. `'system'`, `'none'`) —
 * or `null` when the install site can't be found (extraction likely broke).
 */
export const extractDarkModeSelector = (source) => {
  const match = /use\(\s*PrimeVue\s*,[\s\S]*?darkModeSelector\s*:\s*([^,}\s]+)/.exec(source)
  if (match === null) return null
  const raw = match[1].trim()
  if (raw === '!1' || raw === 'false') return 'false'
  if (raw === '!0' || raw === 'true') return 'true'
  return raw.replace(/^['"]|['"]$/g, '')
}

/** PrimeVue-stack versions web-forms was built against (published devDeps). */
export const bundledPrimeVueVersions = () => {
  const { pkg } = findWebFormsDist()
  return {
    primevue: pkg.devDependencies?.primevue,
    themes: pkg.devDependencies?.['@primeuix/themes'],
    primeflex: pkg.devDependencies?.primeflex,
    webForms: pkg.version,
  }
}

/** Parses the --odk-* declarations out of our src/styles/odk-tokens.css. */
export const parseTokensCss = (cssText) => {
  const tokens = new Map()
  for (const line of cssText.split('\n')) {
    const match = line.match(/^\s*(--odk-[a-z0-9-]+):\s*(.+?);\s*$/i)
    if (match !== null) tokens.set(match[1], match[2].trim())
  }
  return tokens
}
