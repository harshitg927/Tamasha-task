import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false)

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    console.log('Saved theme from localStorage:', savedTheme)
    
    // Check system preference if no saved theme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark') {
      // Dark mode
      setIsDark(true)
      document.documentElement.classList.add('dark')
      console.log('✅ Set to DARK mode (from localStorage)')
    } else if (savedTheme === 'light') {
      // Light mode
      setIsDark(false)
      document.documentElement.classList.remove('dark')
      console.log('✅ Set to LIGHT mode (from localStorage)')
    } else {
      // Use system preference as default
      if (prefersDark) {
        setIsDark(true)
        document.documentElement.classList.add('dark')
        console.log('✅ Set to DARK mode (system preference)')
      } else {
        setIsDark(false)
        document.documentElement.classList.remove('dark')
        console.log('✅ Set to LIGHT mode (system preference)')
      }
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    
    if (newIsDark) {
      // Switching to dark mode
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      console.log('✅ Switched to DARK mode')
    } else {
      // Switching to light mode
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      console.log('✅ Switched to LIGHT mode')
    }
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
} 