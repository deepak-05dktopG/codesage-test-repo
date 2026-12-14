import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';

const TodoInputTaker = () => {
  const [text, setText] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed) {
      addTodo(trimmed);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task"
        className="todo-input__field"
      />
      <button type="submit" className="todo-input__button">
        Add
      </button>
    </form>
  );
};

export default TodoInputTaker;
