import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = text.trim();

    if (!cleaned) {
      setError('Tugas tidak boleh kosong.');
      return;
    }

    onAddTodo(cleaned);
    setText('');
    setError('');
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <form className="bento-form" onSubmit={handleSubmit} noValidate>
      <div className="form-inner">
        <input
          type="text"
          className={error ? 'form-field error' : 'form-field'}
          placeholder="Tulis tugas baru di sini..."
          value={text}
          onChange={handleChange}
          aria-label="Tugas baru"
        />
        <button type="submit" className="submit-cta">
          Tambah
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default TodoForm;