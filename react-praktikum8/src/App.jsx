import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua');

  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now() + Math.random(),
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  return (
    <div className="bento-canvas">
      <div className="bento-container">
        <header className="bento-hero">
          <div className="hero-left">
            <span className="hero-tag">Catatan Tugas</span>
            <h1 className="hero-title">To-Do List</h1>
            <p className="hero-caption">
              Susun daftar tugas, tandai yang sudah beres, dan saring sesuai kebutuhan.
            </p>
          </div>

          <div className="hero-stat-panel">
            <div className="stat-pair">
              <span className="stat-num">{totalCount}</span>
              <span className="stat-label">Total tugas</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-pair">
              <span className="stat-num stat-mint">{completedCount}</span>
              <span className="stat-label">Selesai</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-pair">
              <span className="stat-num stat-amber">{activeCount}</span>
              <span className="stat-label">Aktif</span>
            </div>
          </div>
        </header>

        <div className="bento-progress-strip">
          <div className="progress-top">
            <span>Penyelesaian tugas</span>
            <strong>{progressPercent}%</strong>
          </div>
          <div className="progress-rail">
            <div
              className="progress-bar-active"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <section className="bento-workspace">
          <div className="workspace-controls">
            <TodoForm onAddTodo={handleAddTodo} />

            <div className="filter-bar">
              <span className="filter-caption">Tampilkan:</span>
              <div className="filter-pills" role="group" aria-label="Filter tugas">
                <button
                  type="button"
                  className={filter === 'semua' ? 'pill-btn is-active' : 'pill-btn'}
                  onClick={() => setFilter('semua')}
                >
                  Semua
                </button>
                <button
                  type="button"
                  className={filter === 'aktif' ? 'pill-btn is-active' : 'pill-btn'}
                  onClick={() => setFilter('aktif')}
                >
                  Aktif
                </button>
                <button
                  type="button"
                  className={filter === 'selesai' ? 'pill-btn is-active' : 'pill-btn'}
                  onClick={() => setFilter('selesai')}
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>

          <TodoList
            todos={filteredTodos}
            activeFilter={filter}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        </section>
      </div>
    </div>
  )
}

export default App;