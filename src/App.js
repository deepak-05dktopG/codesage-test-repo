import React, { useCallback, useReducer, useContext, useMemo } from 'react';
import TodoList from './components/TodoList';
import TodoInputTaker from './components/TodoInput';

// Context definition
const TodoContext = React.createContext();

// Reducer
function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    case 'REMOVE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    default:
      return state;

      return state;
  }
}

// Initial state
const initialState = {
  todos: [],
};

// Context provider
const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const addTodo = useCallback((text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    dispatch({ type: 'ADD_TODO', payload: newTodo });
  }, []);
  const toggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);
  const deleteTodo = useCallback((id) => {
    dispatch({ type: 'REMOVE_TODO', payload: id });
  }, []);
  const value = useMemo(() => ({
    todos: state.todos,
    addTodo,
    toggleTodo,
    deleteTodo,
  }), [state.todos, addTodo, toggleTodo, deleteTodo]);
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};

const App = () => {
  return (
    <TodoProvider>
      <div className="app">
        <h1>Todo List</h1>
        <TodoInput />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;
