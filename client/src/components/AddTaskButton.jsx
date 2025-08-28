import { Plus } from 'lucide-react'

const AddTaskButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full text-left p-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200"
    >
      <Plus className="w-5 h-5 inline mr-2" />
      Add a task
    </button>
  )
}

export default AddTaskButton 