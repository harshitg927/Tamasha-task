# Task Manager - Trello-like Clone

A modern, feature-rich task management application built with React that helps you organize your work and boost productivity. Think of it as your personal Trello, but with a clean, intuitive interface and powerful features that make project management a breeze.

## Features

### Dashboard
- **Board Overview**: See all your projects at a glance
- **Create Boards**: Start new projects with custom names
- **Delete Boards**: Remove completed or unnecessary projects
- **Drag & Drop**: Reorder boards to match your workflow priority
- **Visual Stats**: Quick overview of lists and tasks per board

### Board Management
- **Default Lists**: Every board starts with "To Do", "In Progress", and "Done"
- **Custom Lists**: Add unlimited custom lists to match your workflow
- **List Operations**: Rename, delete, and reorganize lists as needed
- **Responsive Design**: Works seamlessly on desktop and mobile

### Task Cards
- **Rich Content**: Title (required) and description (optional)
- **Quick Actions**: Add, edit, and delete tasks with ease
- **Drag & Drop**: Move tasks between lists with smooth animations
- **Modal Editing**: Clean, focused editing experience for task details

### Advanced Features
- **Search Functionality**: Find tasks quickly across all lists
- **Dark Mode**: Toggle between light and dark themes
- **Data Export/Import**: Backup and restore your entire workspace
- **Real-time Persistence**: All changes saved automatically to localStorage

### User Experience
- **Toast Notifications**: Friendly feedback for all actions
- **Smooth Animations**: Polished interactions throughout the app
- **Keyboard Shortcuts**: Efficient navigation and editing
- **Responsive Layout**: Optimized for all screen sizes

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.jsx    # Main dashboard view
│   ├── Board.jsx        # Individual board view
│   ├── List.jsx         # List component
│   ├── Task.jsx         # Task card component
│   ├── TaskModal.jsx    # Task editing modal
│   ├── CreateBoardModal.jsx  # Board creation modal
│   ├── SearchBar.jsx    # Search functionality
│   ├── ThemeToggle.jsx  # Dark/light mode toggle
│   ├── ExportImport.jsx # Data backup/restore
│   └── AddListButton.jsx # List creation component
├── contexts/            # React contexts
│   └── ThemeContext.jsx # Theme management
├── utils/               # Utility functions
│   └── localStorage.js  # Data persistence logic
├── App.jsx              # Main application component
└── main.jsx            # Application entry point
```

## Core Functionality

### State Management
- **React Hooks**: Uses `useState` and `useEffect` for state management
- **Context API**: Theme management across components
- **localStorage**: Automatic data persistence without backend
- **Optimized Updates**: Efficient re-rendering and state updates

### Component Architecture
- **Functional Components**: Modern React patterns throughout
- **Props Drilling**: Minimized through smart component organization
- **Event Handling**: Comprehensive user interaction management
- **Error Boundaries**: Graceful error handling and recovery

### Data Persistence
- **localStorage Integration**: All data automatically saved
- **Error Recovery**: Handles localStorage failures gracefully
- **Data Validation**: Ensures data integrity on load/save
- **Backup System**: Export/import functionality for data safety

## UI/UX Features

### Design System
- **TailwindCSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Keyboard navigation and screen reader support
- **Visual Hierarchy**: Clear information architecture

### Interactions
- **Drag & Drop**: Smooth task and board reordering
- **Modal Dialogs**: Focused editing experiences
- **Toast Notifications**: User feedback for all actions
- **Loading States**: Visual feedback during operations

## Technical Implementation

### Libraries Used
- **React 18**: Latest React features and hooks
- **@dnd-kit/core**: Modern drag and drop functionality
- **react-toastify**: Toast notification system
- **lucide-react**: Beautiful, consistent icons
- **Vite**: Fast build tool and development server

## Known Limitations

1. **localStorage Size**: Limited to ~5-10MB depending on browser
2. **No Real-time Sync**: Changes are local to the browser
3. **No User Accounts**: Single-user application
4. **No Offline Mode**: Requires internet for initial load

## Bonus Features Completed

- **Drag & Drop Boards**: Reorder boards on the dashboard
- **Search Functionality**: Filter tasks within boards
- **Dark Mode Toggle**: Complete theme switching
- **Export/Import**: Full data backup and restore
- **Toast Notifications**: User feedback system
- **Responsive Design**: Mobile-friendly interface
---
