import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaXmark, FaInfo, FaExclamation } from 'react-icons/fa6';

const ICONS = {
  success: FaCheck,
  error: FaXmark,
  info: FaInfo,
  warning: FaExclamation,
};

export default function Toast({ toasts, onRemove }) {
  return (
    <div className="toast-container">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || FaInfo;
          return (
            <motion.div
              key={toast.id}
              className={`toast toast-${toast.type}`}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onRemove(toast.id)}
            >
              <div className="toast-icon">
                <Icon />
              </div>
              <span>{toast.message}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
