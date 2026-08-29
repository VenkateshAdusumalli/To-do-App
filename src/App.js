import React, { useState, useCallback, useEffect } from 'react';
import './App.css';
import Background from './components/Background';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import TaskInput from './components/TaskInput';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Toast from './components/Toast';

const STORAGE_KEY = 'taskflow-tasks';

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all');
  const [toasts, setToasts] = useState([]);

  // Persist whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Toast helper
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // CRUD
  const addTask = useCallback(
    (text, priority, category) => {
      const task = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        text,
        priority,
        category,
        completed: false,
        createdAt: Date.now(),
      };
      setTasks((prev) => [task, ...prev]);
      showToast('Task added successfully!', 'success');
    },
    [showToast]
  );

  const toggleTask = useCallback(
    (id) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
      const task = tasks.find((t) => t.id === id);
      if (task) {
        showToast(
          task.completed ? 'Task reopened' : 'Task completed! 🎉',
          task.completed ? 'info' : 'success'
        );
      }
    },
    [tasks, showToast]
  );

  const editTask = useCallback(
    (id, newText) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
      );
      showToast('Task updated!', 'info');
    },
    [showToast]
  );

  const deleteTask = useCallback(
    (id) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast('Task deleted', 'error');
    },
    [showToast]
  );

  const clearCompleted = useCallback(() => {
    const count = tasks.filter((t) => t.completed).length;
    if (count === 0) {
      showToast('No completed tasks to clear', 'warning');
      return;
    }
    setTasks((prev) => prev.filter((t) => !t.completed));
    showToast(`${count} completed task${count > 1 ? 's' : ''} cleared`, 'info');
  }, [tasks, showToast]);

  // Derived state
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const filteredTasks = (() => {
    switch (filter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      case 'high':
        return tasks.filter((t) => t.priority === 'high' && !t.completed);
      default:
        return tasks;
    }
  })();

  return (
    <>
      <Background />
      <div className="app-container">
        <Header total={total} completed={completed} pending={pending} />
        <ProgressBar percent={percent} />
        <TaskInput onAdd={addTask} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
        <TaskList
          tasks={filteredTasks}
          allTasks={tasks}
          filter={filter}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />
      </div>
      <Toast toasts={toasts} onRemove={removeToast} />
    </>
  );
}
