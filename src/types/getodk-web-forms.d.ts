/**
 * Module declaration for @getodk/web-forms 1.2.0 — the published package
 * references dist/index.d.ts but does not ship it, so the surface we use is
 * declared here. Types follow `OdkWebForm.vue` and `src/index.ts` of
 * getodk/central-frontend tag v2026.4.0 (packages/web-forms 1.2.0).
 * Keep in sync with scripts/verify-webforms-bundle.mjs.
 */
declare module '@getodk/web-forms' {
  import type { DefineComponent, Plugin } from 'vue'

  export type FetchFormAttachment = (url: URL) => Promise<Response>

  /** Base map of map questions. Web Forms uses OpenStreetMap by default. */
  export type MapProvider = { name: 'google'; apiKey: string } | { name: 'osm' }

  /** Values for the preload properties (`deviceid`, `email`, …). */
  export interface PreloadProperties {
    deviceID?: string
    email?: string
    username?: string
    phoneNumber?: string
  }

  /** Default answers by field name, applied when a new instance starts. */
  export type InstanceDefaults = Record<string, string>

  /** Payload of the `updated` event (autosave). */
  export interface InstanceSnapshot {
    readonly xml: string
    attachments: readonly File[]
  }

  /** Same shape as `editInstance`: an instance to load into the form. */
  export interface RestoreInstanceOptions {
    resolveInstance: () => Promise<Blob | Response | File | string> | Blob | Response | File | string
    attachmentFileNames: readonly string[]
    resolveAttachment: (fileName: string) => Promise<Response>
  }

  export interface OdkWebFormProps {
    formXml: string
    fetchFormAttachment: FetchFormAttachment
    deviceId?: string
    preloadProperties?: PreloadProperties
    instanceDefaults?: InstanceDefaults
    missingResourceBehavior?: 'ERROR' | 'BLANK'
    submissionMaxSize?: number
    attachmentMaxSize?: number
    editInstance?: unknown
    restoreInstance?: RestoreInstanceOptions
    lastSavedXml?: string
    mapProvider?: MapProvider
    /** Emitted when the form language changes (also once at load). */
    onLanguageSelected?: (language: string) => void
    /** Autosave: emitted about 1 s after the last change of the instance. */
    onUpdated?: (instance: InstanceSnapshot) => void
  }

  export const OdkWebForm: DefineComponent<OdkWebFormProps>
  export const webFormsPlugin: Plugin
  export const POST_SUBMIT__NEW_INSTANCE: unique symbol
  export const DEFAULT_MAP_PROVIDER: MapProvider
}
