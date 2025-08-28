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
    const savedBoards = localStorage.getItem('taskManagerBoards')
    if (savedBoards) {
      setBoards(JSON.parse(savedBoards))
    } else {
      // Initialize with default data
      const defaultBoards = [
        {
          id: '1',
          name: 'My First Board',
          lists: [
            {
              id: '1',
              name: 'To Do',
              tasks: [
                { id: '1', title: 'Welcome to Task Manager!', description: 'This is your first task. You can edit, delete, or move it between lists.' }
              ]
            },
            {
              id: '2',
              name: 'In Progress',
              tasks: []
            },
            {
              id: '3',
              name: 'Done',
              tasks: []
            }
          ]
        }
      ]
      setBoards(defaultBoards)
      localStorage.setItem('taskManagerBoards', JSON.stringify(defaultBoards))
    }
  }, [])

  // Save boards to localStorage whenever boards change
  useEffect(() => {
    if (boards.length > 0) {
      localStorage.setItem('taskManagerBoards', JSON.stringify(boards))
    }
  }, [boards])

  const createBoard = (name) => {
    const newBoard = {
      id: Date.now().toString(),
      name,
      lists: [
        { id: '1', name: 'To Do', tasks: [] },
        { id: '2', name: 'In Progress', tasks: [] },
        { id: '3', name: 'Done', tasks: [] }
      ]
    }
    setBoards([...boards, newBoard])
  }

  const importBoards = (importedBoards) => {
    setBoards(importedBoards)
    if (currentBoard) {
      setCurrentBoard(null)
    }
  }

  const reorderBoards = (newBoards) => {
    setBoards(newBoards)
  }

  const deleteBoard = (boardId) => {
    setBoards(boards.filter(board => board.id !== boardId))
    if (currentBoard && currentBoard.id === boardId) {
      setCurrentBoard(null)
    }
  }

  const updateBoard = (boardId, updatedBoard) => {
    setBoards(boards.map(board => 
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
