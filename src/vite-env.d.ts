/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree: adresa completă (https://formspree.io/f/…). Web3Forms: doar cheia de acces. */
  readonly VITE_FORM_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
