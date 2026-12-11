import { useState } from 'react';

const COLORS = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6C5CE7', '#00B894', '#FD79A8', '#0984E3', '#E17055'];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all');

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function startEdit(todo) {
    setEditingId(todo.id);
    setEditText(todo.text);
  }

  function saveEdit(id) {
    if (!editText.trim()) return;
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: editText.trim() } : t)));
    setEditingId(null);
    setEditText('');
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText('');
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
    if (editingId === id) cancelEdit();
  }

  function clearCompleted() {
    setTodos(todos.filter((t) => !t.done));
  }

  const filtered = todos.filter((t) => (filter === 'all' ? true : filter === 'active' ? !t.done : t.done));
  const doneCount = todos.filter((t) => t.done).length;
  const activeCount = todos.length - doneCount;

  return (
    <div className='page'>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .page { min-height: 100vh; padding: 40px 16px; display: flex; justify-content: center; align-items: flex-start; background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 55%, #f5576c 80%, #ff9a56 100%); background-size: 200% 200%; animation: gradientShift 12s ease infinite; font-family: 'Segoe UI', system-ui, sans-serif; }
        @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes popIn { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .card { width: 100%; max-width: 560px; background: rgba(255,255,255,0.97); border-radius: 24px; padding: 32px 28px 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.35); animation: popIn 0.4s ease; }
        .title { margin: 0; text-align: center; font-size: 36px; font-weight: 800; background: linear-gradient(90deg, #667eea, #f5576c, #ff9a56); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .subtitle { text-align: center; color: #7f8c9b; margin: 8px 0 22px; font-size: 15px; }
        .form { display: flex; gap: 10px; margin-bottom: 18px; }
        .input { flex: 1; padding: 13px 16px; font-size: 16px; border: 2px solid #e6e6f0; border-radius: 14px; outline: none; transition: border-color 0.2s, box-shadow 0.2s; background: #f8f9ff; color: #2d3436; }
        .input:focus { border-color: #764ba2; box-shadow: 0 0 0 4px rgba(118,75,162,0.18); background: #ffffff; }
        .addBtn { padding: 13px 22px; font-size: 16px; font-weight: 700; color: #fff; border: none; border-radius: 14px; cursor: pointer; background: linear-gradient(135deg, #667eea, #f5576c); box-shadow: 0 8px 20px rgba(245,87,108,0.35); transition: transform 0.15s, box-shadow 0.15s; }
        .addBtn:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(245,87,108,0.45); }
        .addBtn:active { transform: translateY(0); }
        .stats { display: flex; gap: 10px; justify-content: center; margin-bottom: 16px; flex-wrap: wrap; }
        .pill { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; color: #fff; }
        .filters { display: flex; gap: 8px; justify-content: center; margin-bottom: 18px; }
        .filterBtn { padding: 8px 18px; border-radius: 999px; border: 2px solid #e6e6f0; background: #fff; color: #636e72; font-weight: 700; cursor: pointer; transition: all 0.2s; }
        .filterBtn:hover { transform: translateY(-1px); }
        .list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
        .item { display: flex; align-items: center; gap: 10px; padding: 13px 14px; border-radius: 16px; background: #f8f9ff; border-left: 6px solid #ccc; box-shadow: 0 3px 10px rgba(0,0,0,0.06); animation: popIn 0.3s ease; transition: transform 0.15s, box-shadow 0.15s; }
        .item:hover { transform: translateX(4px); box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
        .check { width: 24px; height: 24px; flex-shrink: 0; border-radius: 50%; border: 2px solid #b2bec3; background: #fff; cursor: pointer; font-size: 14px; line-height: 1; color: #fff; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .check:hover { transform: scale(1.15); }
        .text { flex: 1; cursor: pointer; font-size: 16px; color: #2d3436; word-break: break-word; }
        .doneText { text-decoration: line-through; color: #b2bec3; }
        .editInput { flex: 1; padding: 9px 12px; font-size: 16px; border: 2px solid #f5576c; border-radius: 10px; outline: none; background: #fff; color: #2d3436; }
        .btn { padding: 8px 13px; border: none; border-radius: 10px; font-weight: 700; font-size: 14px; cursor: pointer; color: #fff; transition: transform 0.15s, opacity 0.15s; flex-shrink: 0; }
        .btn:hover { transform: translateY(-2px) scale(1.05); opacity: 0.92; }
        .editBtn { background: linear-gradient(135deg, #fdcb6e, #e17055); }
        .deleteBtn { background: linear-gradient(135deg, #ff6b6b, #ee5253); }
        .saveBtn { background: linear-gradient(135deg, #00b894, #00cec9); }
        .cancelBtn { background: linear-gradient(135deg, #636e72, #2d3436); }
        .empty { text-align: center; padding: 36px 16px; color: #95a5a6; }
        .emptyEmoji { font-size: 52px; display: block; margin-bottom: 12px; }
        .clearBtn { margin-top: 18px; width: 100%; padding: 11px; border: none; border-radius: 12px; background: linear-gradient(135deg, #a29bfe, #6c5ce7); color: #fff; font-weight: 700; cursor: pointer; transition: transform 0.15s; }
        .clearBtn:hover { transform: translateY(-2px); }
        .hint { text-align: center; color: #b2bec3; font-size: 12px; margin-top: 14px; }
      `}</style>
      <div className='card'>
        <h1 className='title'>✨ My Todo List ✨</h1>
        <p className='subtitle'>Add, edit, complete and delete your tasks in style 🎨</p>
        <form className='form' onSubmit={addTodo}>
          <input className='input' value={text} onChange={(e) => setText(e.target.value)} placeholder='Add a new task...' aria-label='New todo' />
          <button className='addBtn' type='submit'>➕ Add</button>
        </form>
        <div className='stats'>
          <span className='pill' style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>📋 Total: {todos.length}</span>
          <span className='pill' style={{ background: 'linear-gradient(135deg,#fdcb6e,#e17055)' }}>⏳ Active: {activeCount}</span>
          <span className='pill' style={{ background: 'linear-gradient(135deg,#00b894,#00cec9)' }}>✅ Done: {doneCount}</span>
        </div>
        <div className='filters'>
          <button type='button' className='filterBtn' onClick={() => setFilter('all')} style={filter === 'all' ? { background: 'linear-gradient(135deg,#667eea,#764ba2)', color: '#fff', borderColor: 'transparent' } : {}}>🌈 All</button>
          <button type='button' className='filterBtn' onClick={() => setFilter('active')} style={filter === 'active' ? { background: 'linear-gradient(135deg,#fdcb6e,#e17055)', color: '#fff', borderColor: 'transparent' } : {}}>⏳ Active</button>
          <button type='button' className='filterBtn' onClick={() => setFilter('completed')} style={filter === 'completed' ? { background: 'linear-gradient(135deg,#00b894,#00cec9)', color: '#fff', borderColor: 'transparent' } : {}}>✅ Completed</button>
        </div>
        {filtered.length === 0 ? (
          <div className='empty'>
            <span className='emptyEmoji'>{filter === 'all' ? '🎉' : '🔍'}</span>
            <p>{filter === 'all' ? 'No tasks yet. Add your first colourful task above!' : 'No tasks in this view.'}</p>
          </div>
        ) : (
          <ul className='list'>
            {filtered.map((todo, index) => {
              const color = COLORS[index % COLORS.length];
              const isEditing = editingId === todo.id;
              return (
                <li key={todo.id} className='item' style={{ borderLeftColor: color }}>
                  {isEditing ? (
                    <>
                      <input className='editInput' value={editText} autoFocus onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(todo.id); if (e.key === 'Escape') cancelEdit(); }} aria-label='Edit todo' />
                      <button type='button' className='btn saveBtn' onClick={() => saveEdit(todo.id)} aria-label='Save edit'>💾 Save</button>
                      <button type='button' className='btn cancelBtn' onClick={cancelEdit} aria-label='Cancel edit'>✖ Cancel</button>
                    </>
                  ) : (
                    <>
                      <button type='button' className='check' onClick={() => toggleTodo(todo.id)} style={todo.done ? { background: color, borderColor: color } : { borderColor: color }} aria-label='Toggle complete'>{todo.done ? '✓' : ''}</button>
                      <span className={todo.done ? 'text doneText' : 'text'} onClick={() => toggleTodo(todo.id)} onDoubleClick={() => startEdit(todo)} title='Click to complete, double-click to edit'>{todo.text}</span>
                      <button type='button' className='btn editBtn' onClick={() => startEdit(todo)} aria-label='Edit todo'>✏️ Edit</button>
                      <button type='button' className='btn deleteBtn' onClick={() => deleteTodo(todo.id)} aria-label='Delete todo'>🗑️ Delete</button>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {doneCount > 0 && <button type='button' className='clearBtn' onClick={clearCompleted}>🧹 Clear Completed ({doneCount})</button>}
        <p className='hint'>Tip: click a task to mark it done, double-click or press Edit to rename it.</p>
      </div>
    </div>
  );
}
