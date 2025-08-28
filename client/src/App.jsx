import { useState, useEffect } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import Dashboard from './components/Dashboard'
import Board from './components/Board'
import './App.css'

function App() {
  const [boards, setBoards] = useState([])
  const [currentBoard, setCurrentBoard] = useState(null)

  // Load data from localStorage on component mount
  useEffect(() => {
    try {
      const savedBoards = localStorage.getItem('taskManagerBoards')
      if (savedBoards) {
        const parsedBoards = JSON.parse(savedBoards)
        setBoards(parsedBoards)
      }
    } catch (error) {
      console.error('Error loading boards from localStorage:', error)
      // If there's an error, start with empty boards
      setBoards([])
    }
  }, [])

  // Save boards to localStorage whenever boards change
  useEffect(() => {
    try {
      localStorage.setItem('taskManagerBoards', JSON.stringify(boards))
      console.log('✅ Boards saved to localStorage:', boards.length, 'boards')
      console.log('📋 Board names:', boards.map(b => b.name))
    } catch (error) {
      console.error('❌ Error saving boards to localStorage:', error)
    }
  }, [boards])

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
    setBoards(prevBoards => [...prevBoards, newBoard])
  }

  const importBoards = (importedBoards) => {
    console.log('📥 Importing boards:', importedBoards.length, 'boards')
    setBoards(importedBoards)
    if (currentBoard) {
      setCurrentBoard(null)
    }
  }

  const reorderBoards = (newBoards) => {
    console.log('🔄 Reordering boards:', newBoards.map(b => b.name))
    setBoards(newBoards)
  }

  const deleteBoard = (boardId) => {
    console.log('🗑️ Deleting board:', boardId)
    setBoards(prevBoards => prevBoards.filter(board => board.id !== boardId))
    if (currentBoard && currentBoard.id === boardId) {
      setCurrentBoard(null)
    }
  }

  const updateBoard = (boardId, updatedBoard) => {
    console.log('✏️ Updating board:', boardId, 'New name:', updatedBoard.name)
    setBoards(prevBoards => prevBoards.map(board => 
      board.id === boardId ? updatedBoard : board
    ))
    if (currentBoard && currentBoard.id === boardId) {
      setCurrentBoard(updatedBoard)
    }
  }

  const openBoard = (board) => {
    setCurrentBoard(board)
  }

  const goBackToDashboard = () => {
    setCurrentBoard(null)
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
      </div>
    </ThemeProvider>
  )
}

export default App
