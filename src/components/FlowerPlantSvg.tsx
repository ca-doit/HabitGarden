import React, { useId } from 'react';
import { motion } from 'motion/react';
import { FlowerSpecies, PlantStage } from '../types/garden';
import { FLOWER_SPECIES } from '../utils/gardenLogic';

interface FlowerPlantSvgProps {
  species: FlowerSpecies;
  stage: PlantStage;
  isThirsty: boolean;
  isWateredToday: boolean;
  isNight?: boolean;
}

export const FlowerPlantSvg: React.FC<FlowerPlantSvgProps> = ({
  species,
  stage,
  isThirsty,
  isWateredToday,
  isNight = true,
}) => {
  const meta = FLOWER_SPECIES[species];
  const uid = useId().replace(/:/g, '');
  const glowGradId = `flower-glow-${uid}`;

  const stemGreen = isNight
    ? isThirsty
      ? '#4A6E58'
      : '#569870'
    : isThirsty
      ? '#7F9B6C'
      : '#5F9A67';
  const leafLight = isNight
    ? isThirsty
      ? '#5B8068'
      : '#76BA8E'
    : isThirsty
      ? '#9EB48B'
      : '#85BD88';
  const leafDark = isNight
    ? isThirsty
      ? '#3D5C49'
      : '#427D5A'
    : isThirsty
      ? '#6B855B'
      : '#4C8456';

  const glowIntensity = !isNight
    ? 0
    : isThirsty
      ? 0.25
      : isWateredToday
        ? 0.95
        : 0.65;

  const glowRadius =
    stage === 4 ? 54 : stage === 3 ? 36 : stage === 2 ? 26 : 20;
  const glowY =
    stage === 4 ? 56 : stage === 3 ? 62 : stage === 2 ? 98 : stage === 1 ? 122 : 144;

  return (
    <svg
      viewBox="0 0 160 180"
      className="h-44 w-40 overflow-visible select-none"
      role="img"
      aria-label={`${meta.label} at stage ${stage + 1} of 5${isThirsty ? ', looking thirsty' : ''}`}
    >
      <defs>
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
          <stop offset="28%" stopColor={meta.glowColor} stopOpacity="0.72" />
          <stop offset="68%" stopColor={meta.petalPrimary} stopOpacity="0.22" />
          <stop offset="100%" stopColor={meta.petalPrimary} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rich moonlit garden soil mound */}
      <ellipse
        cx="80"
        cy="162"
        rx="46"
        ry="11"
        fill={isNight ? '#3B2C24' : '#6F513E'}
      />
      <path
        d="M36 162 Q80 144 124 162 Z"
        fill={isNight ? '#4A372D' : '#7F5D48'}
      />
      <ellipse
        cx="80"
        cy="160"
        rx="28"
        ry="5.5"
        fill={
          isNight
            ? isWateredToday
              ? '#2D211B'
              : '#5A4438'
            : isWateredToday
              ? '#563D2E'
              : '#8D6A54'
        }
        opacity="0.75"
      />
      <circle cx="56" cy="162" r="2.2" fill="#2B1F19" opacity="0.6" />
      <circle cx="102" cy="164" r="1.8" fill="#2B1F19" opacity="0.55" />
      <circle cx="72" cy="165" r="1.5" fill="#705749" opacity="0.5" />

      {/* Drooping / Swaying Plant Group */}
      <motion.g
        initial={false}
        animate={{
          rotate: isThirsty ? -13 : 0,
          scaleY: isThirsty ? 0.93 : 1,
          y: isThirsty ? 4 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 180,
          damping: 16,
        }}
        style={{ originX: '80px', originY: '158px' }}
      >
        <g
          className={isThirsty ? '' : 'animate-sway'}
          style={{ transformOrigin: '80px 158px' }}
        >
          {/* Bioluminescent night aura behind plant / flower */}
          {isNight && (
            <g
              className={isThirsty ? '' : 'animate-aura-pulse'}
              style={{
                transformOrigin: `80px ${glowY}px`,
                opacity: glowIntensity,
              }}
            >
              <circle cx="80" cy={glowY} r={glowRadius} fill={`url(#${glowGradId})`} />
            </g>
          )}

          {/* STAGE 0: SEED */}
          {stage === 0 && (
            <motion.g
              key="stage-0"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              style={{ originX: '80px', originY: '156px' }}
            >
              <path
                d="M80 143 C87 148 88 157 80 159 C72 157 73 148 80 143 Z"
                fill="#C49A6C"
                stroke="#8D6843"
                strokeWidth="1.5"
              />
              <path
                d="M80 144 Q82 138 85 137"
                stroke={isNight ? '#A7F3D0' : '#86BE82'}
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              {isNight && (
                <circle
                  cx="85"
                  cy="137"
                  r="2.4"
                  fill={meta.glowColor}
                  opacity={isWateredToday ? 0.95 : 0.6}
                />
              )}
            </motion.g>
          )}

          {/* STAGE 1: SPROUT */}
          {stage === 1 && (
            <motion.g
              key="stage-1"
              initial={{ scaleY: 0.35, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              style={{ originX: '80px', originY: '158px' }}
            >
              <path
                d="M80 158 Q78 140 80 124"
                stroke={stemGreen}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M80 128 C70 124 62 117 65 111 C69 107 77 115 80 126 Z"
                fill={leafLight}
              />
              <path
                d="M80 126 C90 121 97 114 93 108 C89 105 82 114 80 125 Z"
                fill={leafDark}
              />
              {isNight && (
                <circle
                  cx="80"
                  cy="123"
                  r="3"
                  fill="#FFFBEB"
                  opacity={isWateredToday ? 0.85 : 0.45}
                />
              )}
            </motion.g>
          )}

          {/* STAGE 2: SMALL PLANT */}
          {stage === 2 && (
            <motion.g
              key="stage-2"
              initial={{ scaleY: 0.55, opacity: 0.2 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 210, damping: 15 }}
              style={{ originX: '80px', originY: '158px' }}
            >
              <path
                d="M80 158 Q75 130 80 96"
                stroke={stemGreen}
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M78 136 C63 133 52 122 57 113 C63 108 74 119 78 134 Z"
                fill={leafDark}
              />
              <path
                d="M79 126 C95 123 106 112 100 103 C94 98 83 111 79 125 Z"
                fill={leafLight}
              />
              <path
                d="M80 102 C69 94 64 82 71 78 C77 76 80 88 80 101 Z"
                fill={leafLight}
              />
              <path
                d="M80 101 C91 93 96 82 89 78 C83 76 80 88 80 101 Z"
                fill={leafDark}
              />
              {isNight && (
                <circle
                  cx="80"
                  cy="93"
                  r="3.2"
                  fill={meta.glowColor}
                  opacity={isWateredToday ? 0.9 : 0.5}
                />
              )}
            </motion.g>
          )}

          {/* STAGE 3: BUD */}
          {stage === 3 && (
            <motion.g
              key="stage-3"
              initial={{ scaleY: 0.65, opacity: 0.3 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              style={{ originX: '80px', originY: '158px' }}
            >
              <path
                d="M80 158 Q73 118 80 72"
                stroke={stemGreen}
                strokeWidth="4.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M78 136 C60 132 48 119 54 109 C61 103 74 117 78 134 Z"
                fill={leafDark}
              />
              <path
                d="M78 121 C98 118 110 105 103 95 C96 89 83 104 78 120 Z"
                fill={leafLight}
              />
              <path
                d="M77 98 C64 93 56 82 62 76 C67 72 75 83 78 96 Z"
                fill={leafLight}
              />

              {/* Plump glowing flower bud */}
              <g
                transform="translate(80, 68)"
                style={
                  isNight
                    ? { filter: `drop-shadow(0 0 8px ${meta.glowColor})` }
                    : undefined
                }
              >
                <path
                  d="M0 8 C-11 2 -11 -16 0 -22 C11 -16 11 2 0 8 Z"
                  fill={meta.petalPrimary}
                />
                <path
                  d="M0 8 C-6 2 -5 -13 0 -19 C5 -13 6 2 0 8 Z"
                  fill={meta.petalSecondary}
                  opacity="0.85"
                />
                <path
                  d="M-9 2 Q0 12 9 2 Q4 9 0 9 Q-4 9 -9 2 Z"
                  fill={leafDark}
                />
              </g>
            </motion.g>
          )}

          {/* STAGE 4: FULL BLOOM */}
          {stage === 4 && (
            <motion.g
              key="stage-4"
              initial={{ scale: 0.72, opacity: 0.3 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 210, damping: 14 }}
              style={{ originX: '80px', originY: '158px' }}
            >
              <path
                d="M80 158 Q72 115 80 62"
                stroke={stemGreen}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M78 138 C58 134 45 120 52 108 C59 101 73 118 78 136 Z"
                fill={leafDark}
              />
              <path
                d="M77 122 C99 118 112 104 104 93 C97 86 83 104 77 121 Z"
                fill={leafLight}
              />
              <path
                d="M76 96 C60 91 51 79 58 71 C64 67 74 80 77 95 Z"
                fill={leafLight}
              />
              <path
                d="M78 88 C93 83 101 73 95 66 C90 62 81 74 78 87 Z"
                fill={leafDark}
              />

              {/* Luminous Species-Specific Full Blossom */}
              <g
                transform="translate(80, 56)"
                style={
                  isNight
                    ? {
                        filter: `drop-shadow(0 0 ${isWateredToday ? 14 : 9}px ${meta.glowColor})`,
                      }
                    : undefined
                }
              >
                <FlowerBlossom species={species} isNight={isNight} />
              </g>
            </motion.g>
          )}
        </g>
      </motion.g>
    </svg>
  );
};

const FlowerBlossom: React.FC<{ species: FlowerSpecies; isNight: boolean }> = ({
  species,
  isNight,
}) => {
  const meta = FLOWER_SPECIES[species];

  switch (species) {
    case 'morning-glory':
      return (
        <g>
          <g transform="translate(-14, 10) scale(0.55) rotate(-25)">
            <path d="M0 10 C-14 -4 -16 -22 0 -24 C16 -22 14 -4 0 10 Z" fill={meta.petalPrimary} />
            <ellipse cx="0" cy="-16" rx="11" ry="6" fill={meta.petalSecondary} />
          </g>
          <path
            d="M0 12 C-24 2 -28 -26 0 -30 C28 -26 24 2 0 12 Z"
            fill={meta.petalPrimary}
          />
          <ellipse cx="0" cy="-15" rx="22" ry="12" fill={meta.petalSecondary} />
          <path
            d="M0 -24 L4 -16 L13 -15 L6 -10 L8 -2 L0 -7 L-8 -2 L-6 -10 L-13 -15 L-4 -16 Z"
            fill="#FFFFFF"
            opacity="0.95"
          />
          <circle cx="0" cy="-13" r="4.8" fill={isNight ? '#FFFBEB' : meta.centerColor} />
        </g>
      );

    case 'meadow-daisy':
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-19"
              rx="5.5"
              ry="14"
              fill={i % 2 === 0 ? meta.petalPrimary : meta.petalSecondary}
              stroke="#E9DFCF"
              strokeWidth="0.6"
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle cx="0" cy="0" r="10.5" fill={meta.centerColor} />
          <circle cx="-2.5" cy="-2.5" r="3.5" fill="#FFFBEB" opacity="0.85" />
        </g>
      );

    case 'blush-peony':
      return (
        <g>
          {Array.from({ length: 8 }).map((_, i) => (
            <circle
              key={`outer-${i}`}
              cx="0"
              cy="-15"
              r="13"
              fill={meta.petalPrimary}
              transform={`rotate(${i * 45})`}
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <circle
              key={`mid-${i}`}
              cx="0"
              cy="-9"
              r="10.5"
              fill={meta.petalSecondary}
              transform={`rotate(${i * 60 + 18})`}
            />
          ))}
          <circle cx="0" cy="0" r="10" fill="#F9C5D3" />
          <circle cx="0" cy="0" r="6" fill={isNight ? '#FFFBEB' : meta.centerColor} />
        </g>
      );

    case 'sunlit-marigold':
      return (
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={`m-outer-${i}`}
              d="M0 0 C-7 -12 -6 -28 0 -30 C6 -28 7 -12 0 0 Z"
              fill={i % 2 === 0 ? meta.petalPrimary : meta.petalSecondary}
              transform={`rotate(${i * (360 / 14)})`}
            />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={`m-inner-${i}`}
              d="M0 0 C-5 -8 -5 -19 0 -21 C5 -19 5 -8 0 0 Z"
              fill="#FDE68A"
              transform={`rotate(${i * 36 + 15})`}
            />
          ))}
          <circle cx="0" cy="0" r="8.5" fill={meta.centerColor} />
          <circle cx="-2" cy="-2" r="3" fill="#FFFBEB" opacity="0.85" />
        </g>
      );

    case 'serene-lotus':
      return (
        <g transform="translate(0, 4)">
          <path d="M0 8 C-26 4 -30 -16 -14 -24 C-6 -14 -3 -2 0 8 Z" fill={meta.petalPrimary} />
          <path d="M0 8 C26 4 30 -16 14 -24 C6 -14 3 -2 0 8 Z" fill={meta.petalPrimary} />
          <path d="M0 8 C-17 0 -17 -22 -7 -29 C-2 -18 -1 -4 0 8 Z" fill={meta.petalSecondary} />
          <path d="M0 8 C17 0 17 -22 7 -29 C2 -18 1 -4 0 8 Z" fill={meta.petalSecondary} />
          <path d="M0 8 C-10 -4 -9 -26 0 -33 C9 -26 10 -4 0 8 Z" fill="#FCD6E1" />
          <ellipse cx="0" cy="-6" rx="5.5" ry="3.5" fill={isNight ? '#FFFBEB' : meta.centerColor} />
        </g>
      );

    case 'coral-poppy':
      return (
        <g>
          {[0, 90, 180, 270].map((deg, idx) => (
            <path
              key={deg}
              d="M0 0 C-18 -10 -18 -30 0 -28 C18 -30 18 -10 0 0 Z"
              fill={idx % 2 === 0 ? meta.petalPrimary : meta.petalSecondary}
              transform={`rotate(${deg + 45})`}
            />
          ))}
          <circle cx="0" cy="0" r="8" fill={meta.centerColor} />
          <circle cx="0" cy="0" r="3.8" fill="#D9F99D" />
        </g>
      );

    case 'lavender-sprig':
      return (
        <g transform="translate(0, 8)">
          {[-26, -18, -10, -2].map((y, idx) => (
            <g key={idx} transform={`translate(0, ${y})`}>
              <ellipse cx="-6" cy="0" rx="5.5" ry="4" fill={meta.petalPrimary} transform="rotate(-25 -6 0)" />
              <ellipse cx="6" cy="0" rx="5.5" ry="4" fill={meta.petalSecondary} transform="rotate(25 6 0)" />
              <ellipse cx="0" cy="-3" rx="4.5" ry="5" fill={isNight ? '#F3E8FF' : meta.centerColor} />
            </g>
          ))}
          <ellipse cx="0" cy="-33" rx="4.5" ry="6" fill={meta.petalPrimary} />
        </g>
      );

    case 'wild-tulip':
      return (
        <g transform="translate(0, 6)">
          <path
            d="M0 6 C-20 4 -20 -24 -8 -30 C-2 -20 0 -10 0 6 Z"
            fill={meta.petalPrimary}
          />
          <path
            d="M0 6 C20 4 20 -24 8 -30 C2 -20 0 -10 0 6 Z"
            fill={meta.petalPrimary}
          />
          <path
            d="M0 6 C-12 -2 -10 -24 0 -32 C10 -24 12 -2 0 6 Z"
            fill={meta.petalSecondary}
          />
        </g>
      );
  }
};
