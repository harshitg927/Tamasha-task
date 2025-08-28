import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { toast } from 'react-toastify'
import Task from './Task'
import AddTaskButton from './AddTaskButton'
import { Trash2 } from 'lucide-react'

const List = ({ 
  list, 
  onUpdateList, 
  onDeleteList, 
  onAddTask, 
  onUpdateTask, 
  onDeleteTask, 
  onOpenTaskModal,
  isEditing,
  onEditStart,
  onEditEnd
}) => {
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [editingName, setEditingName] = useState(list.name)

  const { setNodeRef } = useDroppable({
    id: list.id,
  })

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Date.now().toString(),
        title: newTaskTitle.trim(),
        description: newTaskDescription.trim()
      }
      onAddTask(list.id, newTask)
      setNewTaskTitle('')
      setNewTaskDescription('')
      setShowAddTask(false)
      
      // Show success toast
      toast.success(`Task "${newTaskTitle.trim()}" added to "${list.name}"!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    } else {
      // Show error toast for empty task title
      toast.error('Please enter a task title', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    }
  }

  const handleUpdateListName = () => {
    if (editingName.trim() && editingName !== list.name) {
      onUpdateList(list.id, { ...list, name: editingName.trim() })
    }
    onEditEnd()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleUpdateListName()
    } else if (e.key === 'Escape') {
      setEditingName(list.name)
      onEditEnd()
    }
  }

  return (
    <div 
      ref={setNodeRef}
      className="list-container w-80 flex-shrink-0"
    >
      {/* List Header */}
      <div className="flex justify-between items-center mb-4">
        {isEditing ? (
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            onBlur={handleUpdateListName}
            onKeyDown={handleKeyPress}
            className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            autoFocus
          />
        ) : (
          <div className="flex items-center flex-1">
            <h3 
              className="text-lg font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 px-2 py-1 rounded"
              onClick={onEditStart}
            >
              {list.name}
            </h3>
            <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
              {list.tasks.length}
            </span>
          </div>
        )}
        
        <button
          onClick={() => onDeleteList(list.id)}
          className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 ml-2"
          title="Delete list"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Tasks */}
      <div className="space-y-3 mb-4">
        {list.tasks.map(task => (
          <Task
            key={task.id}
            task={task}
            onUpdateTask={(updatedTask) => onUpdateTask(list.id, task.id, updatedTask)}
            onDeleteTask={() => onDeleteTask(list.id, task.id)}
            onOpenModal={() => onOpenTaskModal(task, list.id)}
          />
        ))}
      </div>

      {/* Add Task */}
      {showAddTask ? (
        <div className="card mb-3">
          <input
            type="text"
            placeholder="Task title..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            autoFocus
          />
          <textarea
            placeholder="Task description (optional)..."
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            rows="2"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleAddTask}
              className="btn-primary text-sm"
              disabled={!newTaskTitle.trim()}
            >
              Add Task
            </button>
            <button
              onClick={() => {
                setShowAddTask(false)
                setNewTaskTitle('')
                setNewTaskDescription('')
              }}
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <AddTaskButton onClick={() => setShowAddTask(true)} />
      )}
    </div>
  )
}

export default List 