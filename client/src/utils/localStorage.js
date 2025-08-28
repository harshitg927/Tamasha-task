// localStorage utility functions for safe data persistence
import { toast } from 'react-toastify'

const STORAGE_KEY = 'taskManagerBoards'

export const loadBoardsFromStorage = () => {
  try {
    const savedBoards = localStorage.getItem(STORAGE_KEY)
    if (savedBoards) {
      const parsedBoards = JSON.parse(savedBoards)
      console.log('📥 Loaded boards from localStorage:', parsedBoards.length, 'boards')
      return parsedBoards
    }
    console.log('📭 No saved boards found in localStorage')
    return []
  } catch (error) {
    console.error('❌ Error loading boards from localStorage:', error)
    toast.error('Failed to load data from localStorage. Starting with empty boards.', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
    return []
  }
}

export const saveBoardsToStorage = (boards) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards))
    console.log('✅ Boards saved to localStorage:', boards.length, 'boards')
    return true
  } catch (error) {
    console.error('❌ Error saving boards to localStorage:', error)
    toast.error('Failed to save data to localStorage. Your changes may not persist.', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
    return false
  }
}

export const clearBoardsFromStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
    console.log('🗑️ Cleared boards from localStorage')
    return true
  } catch (error) {
    console.error('❌ Error clearing boards from localStorage:', error)
    return false
  }
}

export const getStorageSize = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? new Blob([data]).size : 0
  } catch (error) {
    console.error('❌ Error getting storage size:', error)
    return 0
  }
}

export const debugStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    console.log('🔍 localStorage Debug Info:')
    console.log('Key:', STORAGE_KEY)
    console.log('Data exists:', !!data)
    console.log('Data size:', getStorageSize(), 'bytes')
    if (data) {
      const parsed = JSON.parse(data)
      console.log('Parsed data:', parsed)
      console.log('Number of boards:', parsed.length)
    }
    console.log('localStorage available:', typeof localStorage !== 'undefined')
    console.log('localStorage quota:', navigator.storage?.estimate ? 'Available' : 'Not available')
  } catch (error) {
    console.error('❌ Error debugging storage:', error)
  }
} 