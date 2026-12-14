import React, { useCallback, useReducer, useContext, useMemo } from 'react';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';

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
  }
}

// Provider component
const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, []);
  const toggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);
  const deleteTodo = useCallback((id) => {
    dispatch({ type: 'REMOVE_TODO', payload: id });
  }, []);
  const addTodo = useCallback((text) => {
    dispatch({ type: 'ADD_TODO', payload: { id: Date.now(), text, completed: false } });
  }, []);
  const value = useMemo(() => ({ todos: state, toggleTodo, deleteTodo, addTodo }), [state, toggleTodo, deleteTodo, addTodo]);
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

// Main component
const App = () => {
  return (
    <div className="app">
      <TodoInput />
      <TodoList />
    </div>
  );
};

export default App;
