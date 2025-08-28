import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'react-toastify'

const AddListButton = ({ onAddList }) => {
  const [showForm, setShowForm] = useState(false)
  const [listName, setListName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (listName.trim()) {
      onAddList(listName.trim())
      setListName('')
      setShowForm(false)
      
      // Show success toast
      toast.success(`List "${listName.trim()}" added successfully!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    } else {
      // Show error toast for empty list name
      toast.error('Please enter a list name', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    }
  }

  if (showForm) {
    return (
      <div className="list-container w-80 flex-shrink-0">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={listName}
            onChange={(e) => setListName(e.target.value)}
            placeholder="Enter list name..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            autoFocus
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              className="btn-primary text-sm"
              disabled={!listName.trim()}
            >
              Add List
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setListName('')
              }}
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <button
      onClick={() => setShowForm(true)}
      className="list-container w-80 flex-shrink-0 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
    >
      <Plus className="w-6 h-6 mr-2" />
      Add List
    </button>
  )
}

export default AddListButton 