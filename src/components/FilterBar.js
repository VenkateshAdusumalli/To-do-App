import React from 'react';
import { motion } from 'framer-motion';
import {
  FaLayerGroup,
  FaSpinner,
  FaCheckDouble,
  FaFire,
  FaTrashCan,
} from 'react-icons/fa6';

const FILTERS = [
  { key: 'all', label: 'All', icon: FaLayerGroup },
  { key: 'active', label: 'Active', icon: FaSpinner },
  { key: 'completed', label: 'Completed', icon: FaCheckDouble },
  { key: 'high', label: 'High Priority', icon: FaFire },
];

export default function FilterBar({ filter, onFilterChange, onClearCompleted }) {
  return (
    <div className="filter-section">
      {FILTERS.map(({ key, label, icon: Icon }) => (
        <motion.button
          key={key}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
          onClick={() => onFilterChange(key)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Icon /> {label}
        </motion.button>
      ))}

      <div className="filter-right">
        <motion.button
          className="clear-btn"
          onClick={onClearCompleted}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <FaTrashCan /> Clear Done
        </motion.button>
      </div>
    </div>
  );
}
