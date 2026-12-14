import React, { useCallback, useReducer, useContext } from 'react';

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
export const TodoProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = useCallback((text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    dispatch({ type: 'ADD_TODO', payload: newTodo });
    alert(`Added "${newTodo.text}"`);
  }, []);

  const removeTodo = useCallback((id) => {
    dispatch({ type: 'REMOVE_TODO', payload: id });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);

  return (
    <TodoContext.Provider value={{ todos, addTodo, removeTodo, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

// Custom hook
export const useTodos = () => useContext(TodoContext);

// Main App component
export default function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-100 py-8">
        <header className="bg-blue-600 text-white p-4 shadow-md flex items-center justify-between">
          <h1 className="text-2xl font-bold">React Todo List</h1>
          <button onClick={() => window.location.reload()}>Refresh</button>
        </header>

        <main className="max-w-2xl mx-auto px-4 py-6">
          <section className="mb-6">
            <input
              type="text"
              placeholder="Add a new todo..."
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const value = (e.target as HTMLInputElement).value.trim();
                  if (value) {
                    const { addTodo } = useTodos();
                    addTodo(value);
                  }
                }
              }}
              aria-label="Add todo"
            />
          </section>

          <section>
            <ul className="space-y-2">
              {useTodos().todos.map(todo => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                  <label htmlFor={`todo-${todo.id}`} className="flex items-center space-x-2">
                    <input
                      id={`todo-${todo.id}`}
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => useTodos().toggleTodo(todo.id)}
                    />
                    <span>{todo.text}</span>
                  </label>
                  <button onClick={() => useTodos().removeTodo(todo.id)}>Remove</button>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </TodoProvider>
  );
}
