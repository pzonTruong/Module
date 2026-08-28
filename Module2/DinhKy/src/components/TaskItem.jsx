import React from 'react';
import { Trash2, Check } from 'lucide-react';

export default function TaskItem({ task, onToggleTask, onDeleteTask, activeTab }) {
  return (
    <div className="task-item">
      <label className="task-item-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span className="custom-checkbox">
          <Check />
        </span>
        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      </label>

      {activeTab === 'completed' && (
        <button
          className="btn-delete-single"
          onClick={() => onDeleteTask(task.id)}
          title="Delete task"
        >
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
}
