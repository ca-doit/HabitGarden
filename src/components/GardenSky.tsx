import React from 'react';
import { TimeOfDay } from '../types/garden';
import { Fireflies } from './Fireflies';

interface GardenSkyProps {
  timeOfDay: TimeOfDay;
}

const SKY_GRADIENTS: Record<TimeOfDay, string> = {
  morning:
    'linear-gradient(180deg, #CBE4F2 0%, #F8DFD8 45%, #FDE8C8 82%, #FDF8F2 100%)',
  day:
    'linear-gradient(180deg, #9BD1F2 0%, #CBE8F9 52%, #EAF6FC 88%, #FDF8F2 100%)',
  evening:
    'linear-gradient(180deg, #4B4E84 0%, #9E6884 40%, #E79B78 76%, #F9D4AC 100%)',
  night:
    'linear-gradient(180deg, #0D1428 0%, #162242 42%, #203159 76%, #283D5E 100%)',
};

const STARS = [
  { cx: '5%', cy: '12%', r: 1.7, delay: '0.2s' },
  { cx: '11%', cy: '23%', r: 1.3, delay: '1.1s' },
  { cx: '18%', cy: '8%', r: 2.1, delay: '0.6s' },
  { cx: '25%', cy: '19%', r: 1.4, delay: '2.2s' },
  { cx: '32%', cy: '10%', r: 1.8, delay: '0.4s' },
  { cx: '39%', cy: '26%', r: 1.2, delay: '1.7s' },
  { cx: '46%', cy: '14%', r: 1.9, delay: '0.9s' },
  { cx: '54%', cy: '7%', r: 1.5, delay: '2.5s' },
  { cx: '61%', cy: '21%', r: 2.0, delay: '1.3s' },
  { cx: '68%', cy: '11%', r: 1.3, delay: '0.5s' },
  { cx: '75%', cy: '25%', r: 1.7, delay: '1.9s' },
  { cx: '83%', cy: '9%', r: 2.2, delay: '0.8s' },
  { cx: '90%', cy: '18%', r: 1.5, delay: '2.1s' },
  { cx: '95%', cy: '28%', r: 1.3, delay: '1.4s' },
  { cx: '22%', cy: '32%', r: 1.2, delay: '2.7s' },
  { cx: '58%', cy: '31%', r: 1.4, delay: '0.3s' },
  { cx: '78%', cy: '34%', r: 1.2, delay: '1.6s' },
];

export const GardenSky: React.FC<GardenSkyProps> = ({ timeOfDay }) => {
  const isNight = timeOfDay === 'night';
  const isEvening = timeOfDay === 'evening';
  const isMorning = timeOfDay === 'morning';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden transition-all duration-1000"
      style={{ background: SKY_GRADIENTS[timeOfDay] }}
    >
      {/* Night Stars */}
      {isNight && (
        <svg
          className="absolute inset-0 h-80 w-full"
          preserveAspectRatio="none"
        >
          {STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#FFF9E6"
              className="animate-twinkle"
              style={{ animationDelay: star.delay }}
            />
          ))}
        </svg>
      )}

      {/* Celestial Body: Luminous Crescent Moon or Sun */}
      <div
        className="absolute transition-all duration-1000 ease-out"
        style={{
          right: isMorning ? '16%' : isEvening ? '12%' : '12%',
          top: isMorning ? '110px' : isEvening ? '155px' : '38px',
        }}
      >
        {isNight ? (
          <svg width="112" height="112" viewBox="0 0 112 112">
            <defs>
              <radialGradient id="moonHaloOuter" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#C8DCFF" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#C8DCFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="56" cy="56" r="54" fill="url(#moonHaloOuter)" />
            <path
              d="M65 26 C47 29 36 44 37 61 C38 78 53 90 70 87 C55 83 48 70 49 55 C50 40 57 31 65 26 Z"
              fill="#FFF9E2"
            />
          </svg>
        ) : (
          <svg width="110" height="110" viewBox="0 0 110 110">
            <defs>
              <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor={isEvening ? '#FF9D6C' : '#FFF1B8'}
                  stopOpacity="0.65"
                />
                <stop
                  offset="65%"
                  stopColor={isEvening ? '#FFBE86' : '#FFE7A3'}
                  stopOpacity="0.18"
                />
                <stop offset="100%" stopColor="#FFE7A3" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="55" cy="55" r="52" fill="url(#sunHalo)" />
            <circle
              cx="55"
              cy="55"
              r={isMorning ? '23' : isEvening ? '25' : '22'}
              fill={
                isEvening ? '#FF9A62' : isMorning ? '#FFD68A' : '#FFE58F'
              }
            />
          </svg>
        )}
      </div>

      {/* Soft Drifting Clouds / Moonlit Mist */}
      <div className="animate-cloud-slow absolute inset-x-0 top-10 flex justify-between px-10 opacity-80">
        <svg
          width="150"
          height="58"
          viewBox="0 0 150 58"
          className={isNight ? 'opacity-20' : 'opacity-75'}
        >
          <path
            d="M25 46 H125 C135 46 142 39 142 30 C142 22 135 16 127 16 C124 8 115 3 105 3 C93 3 84 10 81 19 C76 15 69 13 62 14 C50 15 41 24 40 34 C38 33 35 32 32 32 C23 32 16 38 16 42 C16 45 20 46 25 46 Z"
            fill={isNight ? '#8DA9D4' : isEvening ? '#FCD5C3' : '#FFFDF9'}
            fillOpacity={isEvening ? '0.62' : '0.78'}
          />
        </svg>
        <svg
          width="120"
          height="48"
          viewBox="0 0 120 48"
          className={`mt-10 hidden sm:block ${isNight ? 'opacity-15' : 'opacity-70'}`}
        >
          <path
            d="M18 38 H102 C109 38 115 33 115 26 C115 20 109 15 103 15 C100 8 92 4 84 4 C74 4 66 10 64 17 C59 14 53 12 47 13 C38 14 31 21 30 29 C28 28 26 28 23 28 C16 28 11 32 11 35 C11 37 14 38 18 38 Z"
            fill={isNight ? '#8DA9D4' : isEvening ? '#FAD1BF' : '#FFFDF9'}
            fillOpacity={isEvening ? '0.55' : '0.72'}
          />
        </svg>
      </div>

      {/* Distant Rolling Garden Hills & Meadow Base */}
      <svg
        className="absolute bottom-0 left-0 h-[58%] w-full"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isNight ? '#1E3439' : isEvening ? '#4F6C63' : '#CBE2C6'}
            />
            <stop
              offset="100%"
              stopColor={isNight ? '#172A2E' : isEvening ? '#3F5951' : '#B6D5AF'}
            />
          </linearGradient>
          <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isNight ? '#193530' : isEvening ? '#456857' : '#AED2A7'}
            />
            <stop
              offset="100%"
              stopColor={isNight ? '#132A26' : isEvening ? '#365647' : '#96C28F'}
            />
          </linearGradient>
          <linearGradient id="foregroundGrass" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isNight ? '#1A3B31' : isEvening ? '#426D53' : '#9BC892'}
            />
            <stop
              offset="55%"
              stopColor={isNight ? '#132F27' : isEvening ? '#355A44' : '#85B87E'}
            />
            <stop
              offset="100%"
              stopColor={isNight ? '#0E241E' : isEvening ? '#294735' : '#73A86C'}
            />
          </linearGradient>
        </defs>

        <path
          d="M0 165 Q360 95 740 150 T1440 130 L1440 500 L0 500 Z"
          fill="url(#farHill)"
        />
        <path
          d="M0 205 Q420 155 860 205 T1440 185 L1440 500 L0 500 Z"
          fill="url(#midHill)"
        />
        <path
          d="M0 245 Q380 218 760 246 T1440 232 L1440 500 L0 500 Z"
          fill="url(#foregroundGrass)"
        />
      </svg>

      {/* Ambient Fireflies drifting through the night & twilight garden */}
      <Fireflies visible={isNight || isEvening} density="ambient" />
    </div>
  );
};
