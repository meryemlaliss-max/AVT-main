import { useSyncExternalStore } from 'react'

/**
 * Colour theme. Dark is the default; a visitor can switch to light from the
 * HUD, and the choice is remembered. The attribute is set on <html> before
 * first paint by the inline script in index.html, so there is no flash.
 */
export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'avt-theme'
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

export function currentTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  return window.localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

function apply(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = theme === 'light' ? '#eef2f9' : '#0a0c10'
}

export function setTheme(theme: Theme) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, theme)
  apply(theme)
  notify()
}

export function toggleTheme() {
  setTheme(currentTheme() === 'light' ? 'dark' : 'light')
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useTheme() {
  return useSyncExternalStore(subscribe, currentTheme, () => 'dark' as Theme)
}
