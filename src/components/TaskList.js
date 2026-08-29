import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaClipboardList } from 'react-icons/fa6';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, allTasks, filter, onToggle, onEdit, onDelete }) {
  const isEmpty = tasks.length === 0;

  const emptyMessage =
    allTasks.length === 0 || filter === 'all'
      ? { title: 'No tasks yet!', subtitle: 'Add your first task to get started ✨' }
      : { title: 'No matching tasks', subtitle: 'Try a different filter ✨' };

  return (
    <div className="task-list">
      <AnimatePresence mode="popLayout">
        {isEmpty ? (
          <motion.div
            key="empty"
            className="empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="empty-illustration"
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
            >
              <FaClipboardList />
            </motion.div>
            <h3>{emptyMessage.title}</h3>
            <p>{emptyMessage.subtitle}</p>
          </motion.div>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
