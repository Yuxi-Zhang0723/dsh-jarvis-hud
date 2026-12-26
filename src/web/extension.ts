import { inject, type Local, type Registry } from './main'

declare const chrome: { storage: { local: Local } }

// MV3 injects a fresh script on each toolbar click. Its isolated world is
// specific to this extension and document and survives those injections.
void inject(chrome.storage.local, globalThis as typeof globalThis & Registry).catch(() => {})
