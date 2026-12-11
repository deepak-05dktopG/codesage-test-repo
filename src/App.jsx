import { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Todo List</h1>
      <form onSubmit={addTodo}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a todo" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span onClick={() => setTodos(todos.map((t) => t.id === todo.id ? { ...t, done: !t.done } : t))} style={{ textDecoration: todo.done ? 'line-through' : 'none', cursor: 'pointer' }}>
              {todo.text}
            </span>
            <button onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
