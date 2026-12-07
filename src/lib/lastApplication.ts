import type { Application } from './supabase';

// sessionStorage can be blocked entirely (sandboxed iframes, strict privacy
// settings) and throws on access. The Success page needs the saved application
// across navigation, so we fall back to module memory for the in-app flow.
const KEY = 'lastApplication';
let memoryApp: Application | null = null;

export function saveLastApplication(app: Application): void {
  memoryApp = app;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(app));
  } catch {
    // Storage unavailable — memory fallback still covers SPA navigation.
  }
}

export function loadLastApplication(): Application | null {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Application;
      memoryApp = parsed;
      return parsed;
    }
  } catch {
    // Storage unavailable or unreadable — use memory fallback.
  }
  return memoryApp;
}
