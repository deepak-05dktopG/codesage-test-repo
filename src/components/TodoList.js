import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  if (todos.length === 0) {
    return (
      <div className="todo-list">
        <p className="todo-list__empty">No tasks yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <ul className="todo-list__items">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            id={todo.id}
            text={todo.text}
            completed={todo.completed}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
