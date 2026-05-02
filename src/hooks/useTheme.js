import { useState, useEffect } from 'react'

const DARK_KEY = 'ailabs-dark'

export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    try { return JSON.parse(localStorage.getItem(DARK_KEY)) ?? false }
    catch { return false }
  })

  useEffect(() => {
    const html = document.documentElement
    isDark ? html.classList.add('dark') : html.classList.remove('dark')
    localStorage.setItem(DARK_KEY, JSON.stringify(isDark))
  }, [isDark])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'blue')
  }, [])

  return { isDark, setIsDark }
}
