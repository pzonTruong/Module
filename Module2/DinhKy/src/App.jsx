import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import DeleteAllButton from './components/DeleteAllButton';

const STORAGE_KEY = 'todo_tasks_module2';

const defaultTasks = [
  { id: '1', text: 'Do coding exercise', completed: false },
  { id: '2', text: 'Do coding exercise', completed: false },
  { id: '3', text: 'Do coding exercise', completed: true },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved tasks', e);
      }
    }
    return defaultTasks;
  });

  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false, // active: true equivalent
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleDeleteAllCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === 'active') return !task.completed;
    if (activeTab === 'completed') return task.completed;
    return true; // 'all' tab
  });

  const hasCompletedTasks = tasks.some((task) => task.completed);

  return (
    <div className="app-container">
      <Header />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Add task input form is only shown on ALL and Active tabs */}
      {(activeTab === 'all' || activeTab === 'active') && (
        <TaskInput onAddTask={handleAddTask} />
      )}

      <TaskList
        tasks={filteredTasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
        activeTab={activeTab}
      />

      {/* Delete All button is only available on Completed tab */}
      {activeTab === 'completed' && (
        <DeleteAllButton
          onDeleteAllCompleted={handleDeleteAllCompleted}
          hasCompletedTasks={hasCompletedTasks}
        />
      )}
    </div>
  );
}
