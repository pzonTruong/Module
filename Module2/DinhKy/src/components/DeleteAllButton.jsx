import React from 'react';
import { Trash2 } from 'lucide-react';

export default function DeleteAllButton({ onDeleteAllCompleted, hasCompletedTasks }) {
  if (!hasCompletedTasks) return null;

  return (
    <div className="delete-all-container">
      <button className="btn-delete-all" onClick={onDeleteAllCompleted}>
        <Trash2 size={14} />
        delete all
      </button>
    </div>
  );
}
