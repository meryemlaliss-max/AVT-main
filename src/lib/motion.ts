import { useSyncExternalStore } from 'react'

/**
 * Motion preference: the OS `prefers-reduced-motion` setting decides the
 * default, and an explicit HUD toggle overrides it. The choice is remembered,
 * so a visitor who turns the scroll sequences on keeps them on.
 */
const STORAGE_KEY = 'avt-motion'
const listeners = new Set<() => void>()

const reducedQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)')

function notify() {
  listeners.forEach((listener) => listener())
}

export function motionEnabled(): boolean {
  if (typeof window === 'undefined') return true
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'on') return true
  if (stored === 'off') return false
  return !reducedQuery().matches
}

export function setMotionEnabled(enabled: boolean) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
  notify()
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  const media = reducedQuery()
  const onSystemChange = () => {
    if (!window.localStorage.getItem(STORAGE_KEY)) notify()
  }
  media.addEventListener('change', onSystemChange)

  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', onSystemChange)
  }
}

export function useMotionEnabled() {
  return useSyncExternalStore(subscribe, motionEnabled, () => true)
}
