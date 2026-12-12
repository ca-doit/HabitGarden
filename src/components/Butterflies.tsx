import React from 'react';
import { motion } from 'motion/react';

interface ButterfliesProps {
  visible: boolean;
}

export const Butterflies: React.FC<ButterfliesProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      {/* First butterfly — blush pink & cream */}
      <motion.div
        className="absolute left-4 top-5"
        animate={{
          x: [0, 26, 48, 18, -8, 0],
          y: [0, -14, 4, 16, -6, 0],
          rotate: [-8, 12, 6, -14, -4, -8],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <ButterflySvg wingMain="#F5A3B7" wingAccent="#FCE2E8" />
      </motion.div>

      {/* Second butterfly — sunlit buttercream & lavender */}
      <motion.div
        className="absolute right-4 top-10"
        animate={{
          x: [0, -24, -42, -12, 12, 0],
          y: [0, 10, -14, -20, 4, 0],
          rotate: [10, -14, -6, 12, 6, 10],
        }}
        transition={{
          duration: 8.8,
          delay: 0.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <ButterflySvg wingMain="#F7D08A" wingAccent="#FFF4D6" size={20} />
      </motion.div>
    </div>
  );
};

const ButterflySvg: React.FC<{
  wingMain: string;
  wingAccent: string;
  size?: number;
}> = ({ wingMain, wingAccent, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    className="drop-shadow-xs"
  >
    {/* Left Wing */}
    <g className="animate-wing-left">
      <path
        d="M15 15 C8 6 2 9 4 16 C5 20 11 19 15 16 Z"
        fill={wingMain}
      />
      <path
        d="M15 17 C9 18 6 24 10 26 C13 27 15 21 15 17 Z"
        fill={wingAccent}
      />
    </g>

    {/* Right Wing */}
    <g className="animate-wing-right">
      <path
        d="M17 15 C24 6 30 9 28 16 C27 20 21 19 17 16 Z"
        fill={wingMain}
      />
      <path
        d="M17 17 C23 18 26 24 22 26 C19 27 17 21 17 17 Z"
        fill={wingAccent}
      />
    </g>

    {/* Body & Antennae */}
    <rect x="15.2" y="10" width="1.6" height="12" rx="0.8" fill="#5B4436" />
    <path
      d="M15.6 10.5 Q13 6.5 11 7 M16.4 10.5 Q19 6.5 21 7"
      stroke="#5B4436"
      strokeWidth="0.9"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
