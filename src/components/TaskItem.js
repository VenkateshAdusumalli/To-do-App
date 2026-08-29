import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPen, FaTrash, FaCheck, FaXmark, FaClock } from 'react-icons/fa6';

function formatTime(timestamp) {
  const diff = Date.now() - timestamp;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      layout
      className={`task-item priority-${task.priority} ${
        task.completed ? 'completed' : ''
      }`}
      initial={{ opacity: 0, x: -30, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 30, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
    >
      {/* Checkbox */}
      <motion.div
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.85 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        {task.completed && '✓'}
      </motion.div>

      {/* Body / Inline Edit */}
      {isEditing ? (
        <>
          <input
            className="edit-input"
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="edit-actions">
            <motion.button
              className="action-btn btn-save"
              onClick={handleSave}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Save"
            >
              <FaCheck />
            </motion.button>
            <motion.button
              className="action-btn btn-cancel"
              onClick={() => {
                setEditText(task.text);
                setIsEditing(false);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Cancel"
            >
              <FaXmark />
            </motion.button>
          </div>
        </>
      ) : (
        <>
          <div className="task-body">
            <div className="task-text">{task.text}</div>
            <div className="task-meta">
              <span className={`task-badge badge-${task.category}`}>
                {capitalize(task.category)}
              </span>
              <span className={`task-badge badge-${task.priority}`}>
                {capitalize(task.priority)}
              </span>
              <span className="task-time">
                <FaClock /> {formatTime(task.createdAt)}
              </span>
            </div>
          </div>

          <div className="task-actions">
            <motion.button
              className="action-btn btn-edit"
              onClick={() => {
                setEditText(task.text);
                setIsEditing(true);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Edit"
            >
              <FaPen />
            </motion.button>
            <motion.button
              className="action-btn btn-delete"
              onClick={() => onDelete(task.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Delete"
            >
              <FaTrash />
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
}
