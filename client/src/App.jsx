import { useState, useEffect } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import Dashboard from './components/Dashboard'
import Board from './components/Board'
import { loadBoardsFromStorage, saveBoardsToStorage, debugStorage } from './utils/localStorage'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App() {
  const [boards, setBoards] = useState([])
  const [currentBoard, setCurrentBoard] = useState(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    console.log('🚀 App component mounting, loading from localStorage...')
    debugStorage()
    
    const savedBoards = loadBoardsFromStorage()
    setBoards(savedBoards)
    setIsInitialized(true)
    
    // No welcome toast - this is just loading data, not user action
    
    // Add event listener for storage changes (in case localStorage is cleared externally)
    const handleStorageChange = (e) => {
      if (e.key === 'taskManagerBoards' && e.newValue === null) {
        console.log('⚠️ localStorage was cleared externally, resetting boards')
        setBoards([])
        
        // Show warning toast
        toast.warning('Your data was cleared externally. All boards have been reset.', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Add beforeunload event listener to ensure data is saved
    const handleBeforeUnload = () => {
      console.log('🔄 Page unloading, ensuring data is saved...')
      // Get the current boards from localStorage to ensure we save the latest state
      const currentBoards = loadBoardsFromStorage()
      saveBoardsToStorage(currentBoards)
    }
    
    window.addEventListener('beforeunload', handleBeforeUnload)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  // Save boards to localStorage whenever boards change
  useEffect(() => {
    // Skip saving on initial load to prevent overwriting
    if (!isInitialized || boards.length === 0) return
    
    saveBoardsToStorage(boards)
  }, [boards, isInitialized])

  const createBoard = (name) => {
    console.log('🆕 Creating new board:', name)
    const newBoard = {
      id: Date.now().toString(),
      name,
      lists: [
        { id: Date.now().toString() + '-1', name: 'To Do', tasks: [] },
        { id: Date.now().toString() + '-2', name: 'In Progress', tasks: [] },
        { id: Date.now().toString() + '-3', name: 'Done', tasks: [] }
      ]
    }
    
    setBoards(prevBoards => {
      const updatedBoards = [...prevBoards, newBoard]
      console.log('📝 Updated boards state:', updatedBoards.length, 'boards')
      return updatedBoards
    })
    
    // Also save immediately to localStorage to ensure persistence
    const currentBoards = loadBoardsFromStorage()
    const updatedBoards = [...currentBoards, newBoard]
    saveBoardsToStorage(updatedBoards)
    
    // Show success toast
    toast.success(`Board "${name}" created successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const importBoards = (importedBoards) => {
    console.log('📥 Importing boards:', importedBoards.length, 'boards')
    setBoards(importedBoards)
    
    // Also save immediately to localStorage to ensure persistence
    saveBoardsToStorage(importedBoards)
    
    if (currentBoard) {
      setCurrentBoard(null)
    }
    
    // Show success toast
    toast.success(`${importedBoards.length} board${importedBoards.length !== 1 ? 's' : ''} imported successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const reorderBoards = (newBoards) => {
    console.log('🔄 Reordering boards:', newBoards.map(b => b.name))
    setBoards(newBoards)
    
    // Also save immediately to localStorage to ensure persistence
    saveBoardsToStorage(newBoards)
  }

  const deleteBoard = (boardId) => {
    console.log('🗑️ Deleting board:', boardId)
    
    // Get board name before deletion for toast message
    const boardToDelete = boards.find(board => board.id === boardId)
    const boardName = boardToDelete ? boardToDelete.name : 'Board'
    
    setBoards(prevBoards => {
      const updatedBoards = prevBoards.filter(board => board.id !== boardId)
      console.log('📝 Updated boards state after deletion:', updatedBoards.length, 'boards')
      return updatedBoards
    })
    
    if (currentBoard && currentBoard.id === boardId) {
      setCurrentBoard(null)
    }
    
    // Also save immediately to localStorage to ensure persistence
    const currentBoards = loadBoardsFromStorage()
    const updatedBoards = currentBoards.filter(board => board.id !== boardId)
    saveBoardsToStorage(updatedBoards)
    
    // Show success toast
    toast.success(`Board "${boardName}" deleted successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const updateBoard = (boardId, updatedBoard) => {
    console.log('✏️ Updating board:', boardId, 'New name:', updatedBoard.name)
    setBoards(prevBoards => {
      const updatedBoards = prevBoards.map(board => 
        board.id === boardId ? updatedBoard : board
      )
      console.log('📝 Updated boards state after board update:', updatedBoards.length, 'boards')
      return updatedBoards
    })
    
    if (currentBoard && currentBoard.id === boardId) {
      setCurrentBoard(updatedBoard)
    }
    
    // Also save immediately to localStorage to ensure persistence
    const currentBoards = loadBoardsFromStorage()
    const updatedBoards = currentBoards.map(board => 
      board.id === boardId ? updatedBoard : board
    )
    saveBoardsToStorage(updatedBoards)
  }

  const openBoard = (board) => {
    setCurrentBoard(board)
  }

  const goBackToDashboard = () => {
    setCurrentBoard(null)
  }

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your boards...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        {currentBoard ? (
          <Board 
            board={currentBoard}
            onUpdateBoard={updateBoard}
            onGoBack={goBackToDashboard}
          />
        ) : (
          <Dashboard 
            boards={boards}
            onCreateBoard={createBoard}
            onDeleteBoard={deleteBoard}
            onOpenBoard={openBoard}
            onImportBoards={importBoards}
            onReorderBoards={reorderBoards}
          />
        )}
        
        {/* Toast Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          toastStyle={{
            backgroundColor: 'white',
            color: '#374151',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          }}
        />
      </div>
    </ThemeProvider>
  )
}

export default App
