import { useDraggable } from '@dnd-kit/core'
import { Edit, Trash2 } from 'lucide-react'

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
          <Edit className="w-4 h-4" />
        </button>
        <button
          onClick={handleDeleteClick}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400"
          title="Delete task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default Task 