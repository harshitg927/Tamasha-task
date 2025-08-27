# Task Manager App (Trello-like Clone)

A modern, responsive task management application built with React, Vite, and TailwindCSS. This Trello-like clone supports multiple boards, lists, and drag-and-drop functionality for task cards.

## Features

### Core Features
- **Dashboard**: View all created boards with statistics
- **Board Management**: Create, delete, and navigate between boards
- **List Management**: Add, rename, and delete lists within boards
- **Task Management**: Create, edit, and delete tasks with titles and descriptions
- **Drag & Drop**: Move tasks between lists using intuitive drag-and-drop
- **Data Persistence**: All data is automatically saved to localStorage

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface built with TailwindCSS
- **Interactive Elements**: Hover effects, smooth transitions, and visual feedback
- **Modal Dialogs**: Clean modal interfaces for creating and editing tasks

### Technical Features
- **React Hooks**: Uses useState and useEffect for state management
- **Component Architecture**: Well-organized, reusable components
- **Drag & Drop**: Powered by @dnd-kit/core for smooth interactions
- **Local Storage**: Automatic data persistence without backend requirements

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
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
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard view
│   ├── Board.jsx             # Individual board view
│   ├── List.jsx              # List component within boards
│   ├── Task.jsx              # Individual task cards
│   ├── CreateBoardModal.jsx  # Modal for creating boards
│   ├── TaskModal.jsx         # Modal for editing tasks
│   ├── AddListButton.jsx     # Button for adding new lists
│   └── AddTaskButton.jsx     # Button for adding new tasks
├── App.jsx                   # Main application component
├── index.css                 # Global styles and TailwindCSS
└── App.css                   # Custom component styles
```

## Usage Guide

### Creating a Board
1. Click "Create New Board" on the dashboard
2. Enter a board name and click "Create Board"
3. The board will be created with default lists: "To Do", "In Progress", and "Done"

### Managing Lists
- **Add List**: Click the "Add List" button at the end of the board
- **Rename List**: Click on the list name to edit it inline
- **Delete List**: Click the delete icon next to the list name

### Managing Tasks
- **Add Task**: Click "Add a task" within any list
- **Edit Task**: Click on any task card to open the edit modal
- **Delete Task**: Use the delete button in the task modal or the delete icon on the card
- **Move Task**: Drag and drop tasks between lists

### Navigation
- Use the back arrow in the board header to return to the dashboard
- All changes are automatically saved to localStorage

## Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **TailwindCSS**: Utility-first CSS framework
- **@dnd-kit/core**: Drag and drop functionality
- **localStorage**: Client-side data persistence

## Browser Support

The application works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- localStorage API

## Known Limitations

- Data is stored locally in the browser (localStorage)
- No user authentication or multi-user support
- No real-time collaboration features
- Limited to browser storage capacity
- No offline functionality beyond cached data

## Future Enhancements

Potential improvements that could be added:
- User authentication and cloud storage
- Real-time collaboration
- Task labels and priorities
- Due dates and reminders
- Search functionality
- Dark mode toggle
- Export/import functionality
- Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
