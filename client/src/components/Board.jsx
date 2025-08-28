import { useState, useMemo } from 'react'
import { DndContext, closestCorners } from '@dnd-kit/core'
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable'
import { toast } from 'react-toastify'
import List from './List'
import AddListButton from './AddListButton'
import TaskModal from './TaskModal'
import SearchBar from './SearchBar'
import { ArrowLeft } from 'lucide-react'

const Board = ({ board, onUpdateBoard, onGoBack }) => {
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [editingList, setEditingList] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Filter tasks based on search term
  const filteredBoard = useMemo(() => {
    if (!searchTerm.trim()) {
      return board
    }

    const searchLower = searchTerm.toLowerCase()
    const filteredLists = board.lists.map(list => ({
      ...list,
      tasks: list.tasks.filter(task =>
        task.title.toLowerCase().includes(searchLower) ||
        (task.description && task.description.toLowerCase().includes(searchLower))
      )
    }))

    return {
      ...board,
      lists: filteredLists
    }
  }, [board, searchTerm])

  const addList = (name) => {
    console.log('📝 Adding new list:', name, 'to board:', board.name)
    const newList = {
      id: Date.now().toString(),
      name,
      tasks: []
    }
    const updatedBoard = {
      ...board,
      lists: [...board.lists, newList]
    }
    onUpdateBoard(board.id, updatedBoard)
    
    // Show success toast
    toast.success(`List "${name}" added successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const updateList = (listId, updatedList) => {
    console.log('✏️ Updating list:', listId, 'New name:', updatedList.name)
    const updatedLists = board.lists.map(list =>
      list.id === listId ? updatedList : list
    )
    const updatedBoard = {
      ...board,
      lists: updatedLists
    }
    onUpdateBoard(board.id, updatedBoard)
  }

  const deleteList = (listId) => {
    console.log('🗑️ Deleting list:', listId, 'from board:', board.name)
    
    // Get list name before deletion for toast message
    const listToDelete = board.lists.find(list => list.id === listId)
    const listName = listToDelete ? listToDelete.name : 'List'
    
    const updatedLists = board.lists.filter(list => list.id !== listId)
    const updatedBoard = {
      ...board,
      lists: updatedLists
    }
    onUpdateBoard(board.id, updatedBoard)
    
    // Show success toast
    toast.success(`List "${listName}" deleted successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const addTask = (listId, task) => {
    console.log('➕ Adding new task:', task.title, 'to list:', listId)
    const updatedLists = board.lists.map(list =>
      list.id === listId
        ? { ...list, tasks: [...list.tasks, task] }
        : list
    )
    const updatedBoard = {
      ...board,
      lists: updatedLists
    }
    onUpdateBoard(board.id, updatedBoard)
    
    // Show success toast
    toast.success(`Task "${task.title}" added successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const updateTask = (listId, taskId, updatedTask) => {
    console.log('✏️ Updating task:', taskId, 'New title:', updatedTask.title)
    const updatedLists = board.lists.map(list =>
      list.id === listId
        ? {
            ...list,
            tasks: list.tasks.map(task =>
              task.id === taskId ? updatedTask : task
            )
          }
        : list
    )
    const updatedBoard = {
      ...board,
      lists: updatedLists
    }
    onUpdateBoard(board.id, updatedBoard)
  }

  const deleteTask = (listId, taskId) => {
    console.log('🗑️ Deleting task:', taskId, 'from list:', listId)
    
    // Get task title before deletion for toast message
    const list = board.lists.find(list => list.id === listId)
    const taskToDelete = list ? list.tasks.find(task => task.id === taskId) : null
    const taskTitle = taskToDelete ? taskToDelete.title : 'Task'
    
    const updatedLists = board.lists.map(list =>
      list.id === listId
        ? { ...list, tasks: list.tasks.filter(task => task.id !== taskId) }
        : list
    )
    const updatedBoard = {
      ...board,
      lists: updatedLists
    }
    onUpdateBoard(board.id, updatedBoard)
    
    // Show success toast
    toast.success(`Task "${taskTitle}" deleted successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    // Find the source and destination lists
    let sourceListId = null
    let destinationListId = null
    let sourceTask = null

    // Find source list and task
    for (const list of board.lists) {
      const task = list.tasks.find(t => t.id === activeId)
      if (task) {
        sourceListId = list.id
        sourceTask = task
        break
      }
    }

    // Find destination list
    for (const list of board.lists) {
      if (list.id === overId) {
        destinationListId = list.id
        break
      }
      const task = list.tasks.find(t => t.id === overId)
      if (task) {
        destinationListId = list.id
        break
      }
    }

    if (sourceListId && destinationListId && sourceTask) {
      console.log('🔄 Moving task:', sourceTask.title, 'from list:', sourceListId, 'to list:', destinationListId)
      
      // Remove task from source list
      const updatedLists = board.lists.map(list =>
        list.id === sourceListId
          ? { ...list, tasks: list.tasks.filter(task => task.id !== activeId) }
          : list
      )

      // Add task to destination list
      const finalLists = updatedLists.map(list =>
        list.id === destinationListId
          ? { ...list, tasks: [...list.tasks, sourceTask] }
          : list
      )

      const updatedBoard = {
        ...board,
        lists: finalLists
      }
      onUpdateBoard(board.id, updatedBoard)
      
      // No toast for task movement - this is just reordering, not addition/deletion
    }
  }

  const openTaskModal = (task, listId) => {
    setSelectedTask({ ...task, listId })
    setShowTaskModal(true)
  }

  const closeTaskModal = () => {
    setShowTaskModal(false)
    setSelectedTask(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onGoBack}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{board.name}</h1>
            </div>
            <div className="w-64">
              <SearchBar onSearch={setSearchTerm} />
            </div>
          </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="container mx-auto px-4 py-6">
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {filteredBoard.lists.map(list => (
              <List
                key={list.id}
                list={list}
                onUpdateList={updateList}
                onDeleteList={deleteList}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
                onOpenTaskModal={openTaskModal}
                isEditing={editingList === list.id}
                onEditStart={() => setEditingList(list.id)}
                onEditEnd={() => setEditingList(null)}
              />
            ))}
            <AddListButton onAddList={addList} />
          </div>
        </DndContext>
      </div>

      {showTaskModal && selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={closeTaskModal}
          onUpdateTask={(updatedTask) => {
            updateTask(selectedTask.listId, selectedTask.id, updatedTask)
            closeTaskModal()
          }}
          onDeleteTask={() => {
            deleteTask(selectedTask.listId, selectedTask.id)
            closeTaskModal()
          }}
        />
      )}
    </div>
  )
}

export default Board 