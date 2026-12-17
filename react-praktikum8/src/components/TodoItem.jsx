function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className={todo.completed ? 'task-tile is-done' : 'task-tile'}>
      <label className="task-check-area">
        <input
          type="checkbox"
          className="task-cb-hidden"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className="task-cb-box" aria-hidden="true">
          {todo.completed && <span className="task-cb-tick">✓</span>}
        </span>
        <span className={todo.completed ? 'task-name done' : 'task-name'}>
          {todo.text}
        </span>
      </label>

      <div className="task-right-group">
        <span className={todo.completed ? 'task-tag done' : 'task-tag active'}>
          {todo.completed ? 'Selesai' : 'Aktif'}
        </span>
        <button
          type="button"
          className="task-remove-btn"
          onClick={() => onDeleteTodo(todo.id)}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}

export default TodoItem;