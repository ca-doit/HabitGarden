import React from 'react';
import { motion } from 'motion/react';

interface FirefliesProps {
  visible?: boolean;
  density?: 'ambient' | 'plot';
}

const AMBIENT_FIREFLIES = [
  { id: 'f1', left: '8%', top: '34%', dx: 36, dy: -22, duration: 9.5, delay: 0, size: 18, color: '#FDE68A' },
  { id: 'f2', left: '19%', top: '58%', dx: -28, dy: -30, duration: 11, delay: 1.2, size: 14, color: '#D9F99D' },
  { id: 'f3', left: '28%', top: '44%', dx: 42, dy: 18, duration: 10.2, delay: 2.1, size: 16, color: '#FDE68A' },
  { id: 'f4', left: '41%', top: '65%', dx: -34, dy: -26, duration: 8.8, delay: 0.6, size: 15, color: '#FEF08A' },
  { id: 'f5', left: '54%', top: '48%', dx: 30, dy: -20, duration: 12, delay: 1.8, size: 19, color: '#D9F99D' },
  { id: 'f6', left: '66%', top: '62%', dx: -38, dy: 24, duration: 9.8, delay: 0.4, size: 15, color: '#FDE68A' },
  { id: 'f7', left: '76%', top: '39%', dx: -24, dy: -28, duration: 10.6, delay: 2.7, size: 17, color: '#FEF08A' },
  { id: 'f8', left: '88%', top: '54%', dx: -32, dy: 16, duration: 9.2, delay: 1.4, size: 16, color: '#D9F99D' },
  { id: 'f9', left: '14%', top: '76%', dx: 28, dy: -18, duration: 11.4, delay: 3.1, size: 14, color: '#FDE68A' },
  { id: 'f10', left: '34%', top: '80%', dx: -22, dy: -24, duration: 8.5, delay: 0.9, size: 17, color: '#FEF08A' },
  { id: 'f11', left: '61%', top: '78%', dx: 34, dy: -16, duration: 10.9, delay: 2.3, size: 15, color: '#D9F99D' },
  { id: 'f12', left: '83%', top: '74%', dx: -26, dy: -20, duration: 9.6, delay: 1.1, size: 18, color: '#FDE68A' },
  { id: 'f13', left: '48%', top: '28%', dx: 24, dy: 14, duration: 11.8, delay: 1.9, size: 13, color: '#FEF08A' },
  { id: 'f14', left: '92%', top: '32%', dx: -28, dy: 20, duration: 10.4, delay: 0.3, size: 15, color: '#FDE68A' },
];

const PLOT_FIREFLIES = [
  { id: 'pf1', left: '12%', top: '26%', dx: 22, dy: -16, duration: 6.8, delay: 0.2, size: 13, color: '#FDE68A' },
  { id: 'pf2', left: '78%', top: '42%', dx: -20, dy: -18, duration: 7.4, delay: 1.5, size: 12, color: '#D9F99D' },
];

export const Fireflies: React.FC<FirefliesProps> = ({
  visible = true,
  density = 'ambient',
}) => {
  if (!visible) return null;

  const list = density === 'ambient' ? AMBIENT_FIREFLIES : PLOT_FIREFLIES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {list.map((fly) => (
        <motion.div
          key={fly.id}
          className="absolute"
          style={{ left: fly.left, top: fly.top }}
          animate={{
            x: [0, fly.dx * 0.6, fly.dx, fly.dx * 0.3, 0],
            y: [0, fly.dy * 0.8, fly.dy * 0.2, fly.dy, 0],
          }}
          transition={{
            duration: fly.duration,
            delay: fly.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={fly.size}
            height={fly.size}
            viewBox="0 0 24 24"
            className="animate-firefly-glow overflow-visible"
            style={{ animationDelay: `${fly.delay}s` }}
          >
            <defs>
              <radialGradient id={`ff-${fly.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="30%" stopColor={fly.color} stopOpacity="0.9" />
                <stop offset="100%" stopColor={fly.color} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="12" cy="12" r="11" fill={`url(#ff-${fly.id})`} />
            <circle cx="12" cy="12" r="2.2" fill="#FFFBEB" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
