import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Particle colors: RGB, HSL, CMYK
const PARTICLE_COLORS = [
  'rgb(155, 89, 182)',   // RGB purple
  'rgb(0, 174, 239)',    // CMYK cyan
  'rgb(236, 0, 140)',    // CMYK magenta
  'hsl(265, 83%, 72%)',  // HSL lavender
  'rgb(72, 149, 239)',   // RGB ocean
  'rgb(255, 107, 107)',  // RGB coral
];

export default function Background() {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      size: Math.random() * 8 + 3,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <>
      {/* Floating Particles */}
      <div className="bg-particles">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -80, -30, -100],
              x: [0, 40, -60, 20],
              scale: [1, 1.1, 0.9, 1.05],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Glassmorphism Blobs */}
      <motion.div
        className="blob blob-1"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-2"
        animate={{ scale: [1, 1.15, 1], rotate: [0, -25, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="blob blob-3"
        animate={{ scale: [1, 1.25, 1], rotate: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <motion.div
        className="blob blob-4"
        animate={{ scale: [1, 1.1, 1], rotate: [0, -15, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />
    </>
  );
}
