import { useState } from 'react'
import { DndContext, closestCorners } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import CreateBoardModal from './CreateBoardModal'
import ThemeToggle from './ThemeToggle'
import ExportImport from './ExportImport'

const Dashboard = ({ boards, onCreateBoard, onDeleteBoard, onOpenBoard, onImportBoards, onReorderBoards }) => {
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = boards.findIndex(board => board.id === active.id)
    const newIndex = boards.findIndex(board => board.id === over.id)

    if (oldIndex !== -1 && newIndex !== -1) {
      const newBoards = [...boards]
      const [movedBoard] = newBoards.splice(oldIndex, 1)
      newBoards.splice(newIndex, 0, movedBoard)
      
      // Update localStorage
      localStorage.setItem('taskManagerBoards', JSON.stringify(newBoards))
      
      // Update the boards state
      onReorderBoards(newBoards)
      console.log('Boards reordered:', newBoards.map(b => b.name))
    }
  }

  // Sortable Board Card Component
  const SortableBoardCard = ({ board }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: board.id })

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    }

    const handleDeleteClick = (e) => {
      e.preventDefault()
      e.stopPropagation()
      onDeleteBoard(board.id)
    }

    const handleOpenBoardClick = (e) => {
      e.preventDefault()
      e.stopPropagation()
      onOpenBoard(board)
    }

    return (
      <div
        ref={setNodeRef}
        style={style}
        className="card hover:shadow-md transition-shadow duration-200"
      >
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className="absolute top-2 left-2 w-6 h-6 cursor-move opacity-0 hover:opacity-100 transition-opacity duration-200"
        >
          <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 6a2 2 0 11-4 0 2 2 0 014 0zM8 12a2 2 0 11-4 0 2 2 0 014 0zM8 18a2 2 0 11-4 0 2 2 0 014 0zM20 6a2 2 0 11-4 0 2 2 0 014 0zM20 12a2 2 0 11-4 0 2 2 0 014 0zM20 18a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
        </div>

        <div className="flex justify-between items-start mb-4 pl-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate flex-1">
            {board.name}
          </h3>
          <button
            onClick={handleDeleteClick}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 ml-2"
            title="Delete board"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
        
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {board.lists.length} lists • {board.lists.reduce((total, list) => total + list.tasks.length, 0)} tasks
        </div>
        
        <button
          onClick={handleOpenBoardClick}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="w-full btn-secondary"
        >
          Open Board
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Manager</h1>
        <div className="flex items-center space-x-4">
          <ExportImport boards={boards} onImportBoards={onImportBoards} />
          <ThemeToggle />
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Create New Board
          </button>
        </div>
      </div>

      {boards.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
            No boards yet
          </h2>
          <p className="text-gray-500 dark:text-gray-500 mb-6">
            Create your first board to get started with task management
          </p>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Create Your First Board
          </button>
        </div>
      ) : (
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
          <SortableContext items={boards.map(board => board.id)} strategy={verticalListSortingStrategy}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {boards.map(board => (
                <SortableBoardCard key={board.id} board={board} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {showCreateModal && (
        <CreateBoardModal
          onClose={() => setShowCreateModal(false)}
          onCreateBoard={onCreateBoard}
        />
      )}
    </div>
  )
}

export default Dashboard 