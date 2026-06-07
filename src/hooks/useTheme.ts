import { useState, useEffect, useCallback } from 'react'

/** User-selectable preference. Light is the default. */
export type ThemePreference = 'light' | 'dark' | 'system'
/** The theme actually applied to the DOM. */
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'light'
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'dark' || stored === 'light' || stored === 'system' ? stored : 'light'
}

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(getStoredPreference)
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme)

  // Resolved theme is derived during render — no setState-in-effect needed.
  const resolved: ResolvedTheme = preference === 'system' ? systemTheme : preference

  // Subscribe to OS theme changes (matters only while preference === 'system').
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => setSystemTheme(mq.matches ? 'dark' : 'light')
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Sync external systems (the DOM + localStorage) with the resolved theme.
  useEffect(() => {
    applyTheme(resolved)
    localStorage.setItem(STORAGE_KEY, preference)
  }, [resolved, preference])

  const setTheme = useCallback((p: ThemePreference) => setPreference(p), [])
  const toggle = useCallback(
    () => setPreference(p => (p === 'dark' ? 'light' : 'dark')),
    []
  )

  return { preference, resolved, setTheme, toggle }
}
