import { useDraggable } from '@dnd-kit/core'

const Task = ({ task, onUpdateTask, onDeleteTask, onOpenModal }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  const handleDeleteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('Delete button clicked, stopping propagation')
    onDeleteTask()
  }

  const handleEditClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('Edit button clicked, opening modal')
    onOpenModal()
  }

  const handleCardClick = (e) => {
    // Only open modal if the click is not on the delete or edit button
    if (!e.target.closest('button')) {
      onOpenModal()
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="card hover:shadow-md transition-shadow duration-200 relative"
    >
      <div 
        {...listeners}
        {...attributes}
        onClick={handleCardClick}
        className="flex justify-between items-start pr-16 cursor-move"
      >
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">{task.title}</h4>
          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
      </div>
      <div className="absolute top-2 right-2 z-20 flex space-x-1">
        <button
          onClick={handleEditClick}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"
          title="Edit task"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={handleDeleteClick}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400"
          title="Delete task"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Task 