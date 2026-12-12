import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlowerSpecies } from '../types/garden';
import { FLOWER_SPECIES } from '../utils/gardenLogic';

interface PetalShowerProps {
  burstKey: number;
  species: FlowerSpecies;
}

const PETAL_PATHS = [
  'M0 -8 C5 -4 5 5 0 8 C-5 5 -5 -4 0 -8 Z',
  'M0 -7 C6 -2 4 6 0 7 C-4 6 -6 -2 0 -7 Z',
];

const PETALS = [
  { id: 1, xStart: -8, xEnd: -44, yStart: -70, yEnd: 55, rot: -140, delay: 0, scale: 0.9 },
  { id: 2, xStart: 6, xEnd: 46, yStart: -78, yEnd: 48, rot: 155, delay: 0.04, scale: 1 },
  { id: 3, xStart: -16, xEnd: -58, yStart: -52, yEnd: 65, rot: -210, delay: 0.08, scale: 0.8 },
  { id: 4, xStart: 14, xEnd: 54, yStart: -60, yEnd: 62, rot: 185, delay: 0.05, scale: 0.85 },
  { id: 5, xStart: 0, xEnd: -20, yStart: -88, yEnd: 44, rot: -95, delay: 0.1, scale: 0.95 },
  { id: 6, xStart: 2, xEnd: 24, yStart: -82, yEnd: 52, rot: 110, delay: 0.12, scale: 0.85 },
  { id: 7, xStart: -24, xEnd: -34, yStart: -64, yEnd: 70, rot: -165, delay: 0.15, scale: 0.75 },
  { id: 8, xStart: 20, xEnd: 36, yStart: -68, yEnd: 66, rot: 135, delay: 0.14, scale: 0.8 },
  { id: 9, xStart: -4, xEnd: 12, yStart: -92, yEnd: 58, rot: 220, delay: 0.07, scale: 0.7 },
  { id: 10, xStart: 10, xEnd: -14, yStart: -74, yEnd: 68, rot: -180, delay: 0.18, scale: 0.9 },
];

const WATER_DROPS = [
  { id: 'd1', x: -16, delay: 0 },
  { id: 'd2', x: 0, delay: 0.06 },
  { id: 'd3', x: 15, delay: 0.11 },
];

export const PetalShower: React.FC<PetalShowerProps> = ({ burstKey, species }) => {
  const meta = FLOWER_SPECIES[species];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-14 flex justify-center overflow-visible"
    >
      <AnimatePresence>
        {burstKey > 0 && (
          <div key={burstKey} className="relative h-40 w-40">
            {/* Soft water droplets falling onto the soil */}
            {WATER_DROPS.map((drop) => (
              <motion.svg
                key={drop.id}
                width="10"
                height="14"
                viewBox="0 0 10 14"
                className="absolute left-1/2 top-0"
                initial={{ x: drop.x - 5, y: -34, opacity: 0, scale: 0.7 }}
                animate={{
                  y: [ -34, 48, 72 ],
                  opacity: [ 0, 0.9, 0 ],
                  scale: [ 0.7, 1, 0.6 ],
                }}
                transition={{
                  duration: 0.75,
                  delay: drop.delay,
                  ease: 'easeIn',
                }}
              >
                <path
                  d="M5 1 C7.5 5 9 7.5 9 9.5 C9 11.8 7.2 13.5 5 13.5 C2.8 13.5 1 11.8 1 9.5 C1 7.5 2.5 5 5 1 Z"
                  fill="#87C7E8"
                />
              </motion.svg>
            ))}

            {/* Fluttering shower of flower petals */}
            {PETALS.map((petal, index) => (
              <motion.svg
                key={petal.id}
                width="16"
                height="18"
                viewBox="-8 -9 16 18"
                className="absolute left-1/2 top-1/2"
                initial={{
                  x: petal.xStart,
                  y: petal.yStart,
                  opacity: 0,
                  rotate: 0,
                  scale: 0.4,
                }}
                animate={{
                  x: [petal.xStart, (petal.xStart + petal.xEnd) / 2, petal.xEnd],
                  y: [petal.yStart, petal.yStart - 20, petal.yEnd],
                  opacity: [0, 1, 0.9, 0],
                  rotate: [0, petal.rot * 0.5, petal.rot],
                  scale: [0.4, petal.scale, petal.scale * 0.8],
                }}
                transition={{
                  duration: 1.45,
                  delay: petal.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <path
                  d={PETAL_PATHS[index % 2]}
                  fill={
                    index % 3 === 0
                      ? meta.petalPrimary
                      : index % 3 === 1
                        ? meta.petalSecondary
                        : '#F6CAD2'
                  }
                />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
