'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ParticleCanvas({ type = 'Romantic' }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const count = isMobile ? 12 : 24;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // % width
      size: Math.random() * 18 + 12, // px size
      duration: Math.random() * 6 + 6, // s speed
      delay: Math.random() * 4,
      rotation: Math.random() * 360,
      opacity: Math.random() * 0.4 + 0.4,
    }));
    setParticles(newParticles);
  }, [type]);

  const getSymbol = () => {
    switch (type) {
      case 'Birthday':
      case 'Graduation':
        return ['🎈', '🎉', '⭐', '✨'][Math.floor(Math.random() * 4)];
      case 'Anniversary':
      case 'Romantic':
      case 'Love':
      case 'Valentines':
      case 'Proposal':
        return ['❤️', '💕', '💖', '✨', '🌹'][Math.floor(Math.random() * 5)];
      case 'Friendship':
        return ['✨', '⭐', '💛', '🌸'][Math.floor(Math.random() * 4)];
      default:
        return ['✨', '⭐', '💫'][Math.floor(Math.random() * 3)];
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p) => {
        const symbol = getSymbol();
        return (
          <motion.div
            key={p.id}
            initial={{
              y: '105vh',
              x: `${p.x}vw`,
              opacity: 0,
              scale: 0.5,
              rotate: p.rotation,
            }}
            animate={{
              y: '-10vh',
              opacity: [0, p.opacity, p.opacity, 0],
              scale: [0.5, 1, 1, 0.8],
              rotate: p.rotation + 180,
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              fontSize: `${p.size}px`,
            }}
            className="absolute select-none filter drop-shadow-md"
          >
            {symbol}
          </motion.div>
        );
      })}
    </div>
  );
}
