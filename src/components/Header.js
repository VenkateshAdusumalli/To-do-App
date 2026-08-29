import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt } from 'react-icons/fa6';

export default function Header({ total, completed, pending }) {
  return (
    <motion.header
      className="app-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="logo-section">
        <motion.div
          className="logo-icon"
          animate={{
            rotate: [0, 5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <FaBolt />
        </motion.div>
        <div>
          <h1 className="app-title">TaskFlow</h1>
          <p className="app-subtitle">Organize your life beautifully</p>
        </div>
      </div>

      <div className="header-stats">
        <StatPill
          icon="📋"
          value={total}
          label="Total"
          className="stat-total"
          delay={0.1}
        />
        <StatPill
          icon="✓"
          value={completed}
          label="Done"
          className="stat-done"
          delay={0.2}
        />
        <StatPill
          icon="⏰"
          value={pending}
          label="Pending"
          className="stat-pending"
          delay={0.3}
        />
      </div>
    </motion.header>
  );
}

function StatPill({ icon, value, label, className, delay }) {
  return (
    <motion.div
      className={`stat-pill ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: 'backOut' }}
      whileHover={{ y: -2 }}
    >
      <span>{icon}</span>
      <AnimatedNumber value={value} /> {label}
    </motion.div>
  );
}

function AnimatedNumber({ value }) {
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (display === value) return;
    const step = value > display ? 1 : -1;
    const timer = setInterval(() => {
      setDisplay((prev) => {
        const next = prev + step;
        if ((step > 0 && next >= value) || (step < 0 && next <= value)) {
          clearInterval(timer);
          return value;
        }
        return next;
      });
    }, 60);
    return () => clearInterval(timer);
  }, [value, display]);

  return <span>{display}</span>;
}
