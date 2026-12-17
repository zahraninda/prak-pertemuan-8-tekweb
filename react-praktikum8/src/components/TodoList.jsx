import TodoItem from './TodoItem';

function TodoList({ todos, activeFilter, onToggleTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    const emptyHeading =
      activeFilter === 'selesai'
        ? 'Belum ada tugas yang selesai'
        : activeFilter === 'aktif'
          ? 'Tidak ada tugas aktif'
          : 'Belum ada tugas';

    const emptyDesc =
      activeFilter === 'semua'
        ? 'Ketik tugas pertama kamu pada kolom input di atas lalu klik Tambah.'
        : 'Coba pilih filter lain atau tambahkan tugas baru.';

    return (
      <div className="bento-empty">
        <p className="empty-heading">{emptyHeading}</p>
        <p className="empty-desc">{emptyDesc}</p>
      </div>
    );
  }

  return (
    <ul className="bento-task-grid">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;