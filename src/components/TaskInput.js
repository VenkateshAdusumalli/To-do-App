import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaArrowRight } from 'react-icons/fa6';

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('personal');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), priority, category);
    setText('');
  };

  return (
    <motion.form
      className="input-section"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="input-wrapper">
        <div className="input-icon">
          <FaPlus />
        </div>
        <input
          type="text"
          placeholder="What needs to be done today?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          title="Priority"
        >
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          title="Category"
        >
          <option value="personal">🏠 Personal</option>
          <option value="work">💼 Work</option>
          <option value="health">💪 Health</option>
          <option value="study">📚 Study</option>
          <option value="shopping">🛒 Shopping</option>
        </select>
        <motion.button
          type="submit"
          className="add-btn"
          title="Add Task"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaArrowRight />
        </motion.button>
      </div>
    </motion.form>
  );
}
