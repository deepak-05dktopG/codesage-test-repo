# Todo App

A simple React Todo application built with React hooks, Context API, and `useReducer` for state management.

## Features

- Add new todo items
- Mark todos as complete or incomplete
- Delete todo items
- Empty state message when no tasks exist

## Project Structure

```
src/
  App.js              # Main application with TodoContext and todoReducer
  styles.css          # Global styles
  components/
    TodoInput.js      # Form input for adding new todos
    TodoList.js       # Displays list of todo items
```

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

## State Management

The app uses React Context API combined with `useReducer` to manage todo state globally. Supported actions:

- `ADD_TODO` — Adds a new todo item
- `REMOVE_TODO` — Deletes a todo by ID
- `TOGGLE_TODO` — Toggles the completed status of a todo

## Components

- **TodoInput**: Controlled form input that submits new todo text
- **TodoList**: Renders the list of todos or an empty state message

## License

MIT
