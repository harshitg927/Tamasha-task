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
    
    // theme=true means light mode, theme=false means dark mode
    if (savedTheme === 'true') {
      // Light mode
      setIsDark(false)
      document.documentElement.classList.remove('dark')
      console.log('✅ Set to LIGHT mode')
    } else {
      // Dark mode (default or false)
      setIsDark(true)
      document.documentElement.classList.add('dark')
      console.log('✅ Set to DARK mode')
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    
    if (newIsDark) {
      // Switching to dark mode
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'false')
      console.log('✅ Switched to DARK mode')
    } else {
      // Switching to light mode
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'true')
      console.log('✅ Switched to LIGHT mode')
    }
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
} 