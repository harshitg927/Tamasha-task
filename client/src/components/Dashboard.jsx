import { useState } from 'react'
import CreateBoardModal from './CreateBoardModal'

const Dashboard = ({ boards, onCreateBoard, onDeleteBoard, onOpenBoard }) => {
  const [showCreateModal, setShowCreateModal] = useState(false)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
        >
          Create New Board
        </button>
      </div>

      {boards.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-600 mb-4">
            No boards yet
          </h2>
          <p className="text-gray-500 mb-6">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {boards.map(board => (
            <div key={board.id} className="card hover:shadow-md transition-shadow duration-200">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900 truncate flex-1">
                  {board.name}
                </h3>
                <button
                  onClick={() => onDeleteBoard(board.id)}
                  className="text-red-500 hover:text-red-700 ml-2"
                  title="Delete board"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                {board.lists.length} lists • {board.lists.reduce((total, list) => total + list.tasks.length, 0)} tasks
              </div>
              
              <button
                onClick={() => onOpenBoard(board)}
                className="w-full btn-secondary"
              >
                Open Board
              </button>
            </div>
          ))}
        </div>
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