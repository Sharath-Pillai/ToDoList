# 📝 To-Do List Application

A modern, responsive to-do list application built with React, Bootstrap, and Vite. Stay organized and manage your tasks efficiently with a clean and intuitive user interface.

## ✨ Features

- **Add Tasks**: Easily add new tasks with a simple input field
- **Delete Tasks**: Remove completed or unwanted tasks with one click
- **Error Handling**: Get immediate feedback when trying to add empty tasks
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Bootstrap Styling**: Professional UI using React-Bootstrap components
- **Fast Build Tool**: Built with Vite for lightning-fast development and production builds

## 🛠️ Tech Stack

- **React 19.1.1** - UI library
- **Bootstrap 5.3.8** - CSS framework
- **React-Bootstrap 2.10.10** - React components based on Bootstrap
- **Vite 7.1.7** - Build tool and dev server
- **ESLint** - Code quality linting

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## 🚀 Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd ToDoList-Bootstrap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 📖 Usage

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Check code quality and style:

```bash
npm run lint
```

## 📁 Project Structure

```
ToDoList-Bootstrap/
├── src/
│   ├── App.jsx           # Main to-do list component
│   ├── main.jsx          # React application entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration
├── eslint.config.js      # ESLint configuration
├── package.json          # Project metadata and dependencies
└── README.md             # This file
```

## 🎯 How to Use

1. **Open the application** in your browser
2. **Type a task** in the input field
3. **Click "Add Task"** or press Enter to add your task
4. **View your tasks** in the list below
5. **Delete tasks** by clicking the red "Delete" button next to each task

### Error Handling

- If you try to add an empty task, an error message will appear: _"Please provide input"_
- The error clears automatically when you add a valid task

## 🎨 Future Enhancements

Potential features to add:

- Dark mode toggle (buttons already in UI)
- Task completion status (checkboxes)
- Edit tasks functionality
- Local storage persistence
- Task categories/filter
- Due dates
- Priority levels

## 📄 License

This project is open source. Feel free to use, modify, and distribute as needed.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve the application.

---

Created with ❤️ for productive task management
