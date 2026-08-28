import React, { useState } from 'react';

export default function TaskInput({ onAddTask }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text.trim());
    setText('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="add details"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn-add">
        Add
      </button>
    </form>
  );
}
