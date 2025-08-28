import { useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { toast } from 'react-toastify'

const ExportImport = ({ boards, onImportBoards }) => {
  const [showImportModal, setShowImportModal] = useState(false)
  const [importData, setImportData] = useState('')
  const [importError, setImportError] = useState('')

  const exportData = () => {
    const data = {
      boards,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tamasha-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    // No toast for export - this is just downloading data, not adding/deleting
  }

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importData)
      
      if (!parsed.boards || !Array.isArray(parsed.boards)) {
        throw new Error('Invalid data format: boards array not found')
      }
      
      // Validate board structure
      for (const board of parsed.boards) {
        if (!board.id || !board.name || !Array.isArray(board.lists)) {
          throw new Error('Invalid board structure')
        }
        
        for (const list of board.lists) {
          if (!list.id || !list.name || !Array.isArray(list.tasks)) {
            throw new Error('Invalid list structure')
          }
          
          for (const task of list.tasks) {
            if (!task.id || !task.title) {
              throw new Error('Invalid task structure')
            }
          }
        }
      }
      
      onImportBoards(parsed.boards)
      setShowImportModal(false)
      setImportData('')
      setImportError('')
      
      // Import is adding data, so keep the success toast
      toast.success(`${parsed.boards.length} board${parsed.boards.length !== 1 ? 's' : ''} imported successfully!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    } catch (error) {
      setImportError(error.message)
      
      // Show error toast
      toast.error(`Import failed: ${error.message}`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImportData(e.target.result)
        setImportError('')
        
        // No toast for file upload - this is just preparation, not data addition
      }
      reader.onerror = () => {
        toast.error('Failed to read file. Please try again.', {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="flex space-x-2">
      <button
        onClick={exportData}
        className="btn-secondary flex items-center space-x-2"
        title="Export all boards as JSON"
      >
        <Download className="w-4 h-4" />
        <span>Export</span>
      </button>
      
      <button
        onClick={() => setShowImportModal(true)}
        className="btn-secondary flex items-center space-x-2"
        title="Import boards from JSON"
      >
        <Upload className="w-4 h-4" />
        <span>Import</span>
      </button>

      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Import Boards
            </h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Upload JSON file
              </label>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Or paste JSON data
              </label>
              <textarea
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                placeholder="Paste your JSON data here..."
                className="w-full h-32 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              />
            </div>
            
            {importError && (
              <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg text-sm">
                {importError}
              </div>
            )}
            
            <div className="flex space-x-3">
              <button
                onClick={handleImport}
                disabled={!importData.trim()}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Import
              </button>
              <button
                onClick={() => {
                  setShowImportModal(false)
                  setImportData('')
                  setImportError('')
                }}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExportImport 