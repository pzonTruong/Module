import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggleTask, onDeleteTask, activeTab }) {
  if (tasks.length === 0) {
    return <div className="empty-state">No tasks found</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          activeTab={activeTab}
        />
      ))}
    </div>
  );
}
