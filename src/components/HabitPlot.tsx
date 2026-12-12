import React from 'react';
import { motion } from 'motion/react';
import { Check, Droplets } from 'lucide-react';
import { ComputedHabitStatus, Habit, TimeOfDay } from '../types/garden';
import { FLOWER_SPECIES } from '../utils/gardenLogic';
import { FlowerPlantSvg } from './FlowerPlantSvg';
import { PetalShower } from './PetalShower';
import { Butterflies } from './Butterflies';
import { Fireflies } from './Fireflies';

interface HabitPlotProps {
  habit: Habit;
  status: ComputedHabitStatus;
  burstKey: number;
  timeOfDay: TimeOfDay;
  onToggleToday: (habitId: string) => void;
}

export const HabitPlot: React.FC<HabitPlotProps> = ({
  habit,
  status,
  burstKey,
  timeOfDay,
  onToggleToday,
}) => {
  const speciesMeta = FLOWER_SPECIES[habit.species];
  const isNight = timeOfDay === 'night';
  const isTwilightOrNight = isNight || timeOfDay === 'evening';

  return (
    <div className="relative flex flex-col items-center pt-4 pb-2">
      {/* Plant Visual Stage Area */}
      <div className="relative flex h-44 w-44 items-end justify-center">
        <Fireflies
          visible={isTwilightOrNight && !status.isThirsty}
          density="plot"
        />
        <Butterflies visible={status.hasButterflies} />
        <PetalShower burstKey={burstKey} species={habit.species} />

        {/* Subtle grass tufts beside the soil bed */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 34"
          className="pointer-events-none absolute -bottom-1 h-8 w-44"
        >
          <path
            d="M18 30 Q14 14 8 10 Q18 17 22 30 Z M26 30 Q26 12 31 7 Q31 18 30 30 Z"
            fill={isNight ? '#244F3E' : isTwilightOrNight ? '#355D49' : '#6AA367'}
          />
          <path
            d="M148 30 Q147 13 142 8 Q151 16 153 30 Z M158 30 Q162 15 169 11 Q163 20 161 30 Z"
            fill={isNight ? '#244F3E' : isTwilightOrNight ? '#355D49' : '#6AA367'}
          />
        </svg>

        <FlowerPlantSvg
          species={habit.species}
          stage={status.stage}
          isThirsty={status.isThirsty}
          isWateredToday={status.isCompletedToday}
          isNight={isTwilightOrNight}
        />
      </div>

      {/* Wooden Sign Post */}
      <div className="relative -mt-2 flex flex-col items-center">
        {/* Vertical wooden stake */}
        <div
          aria-hidden="true"
          className={`h-3.5 w-3 shadow-inner ${
            isNight ? 'bg-[#4E3526]' : 'bg-[#74513B]'
          }`}
        />

        {/* Interactive Wooden Sign Button */}
        <motion.button
          type="button"
          onClick={() => onToggleToday(habit.id)}
          whileTap={{ scale: 0.96 }}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          aria-pressed={status.isCompletedToday}
          aria-label={`${habit.name} — ${
            status.isCompletedToday
              ? 'watered today, click to undo'
              : status.isThirsty
                ? 'thirsty, click to water today'
                : 'click to water today'
          }`}
          className={`group relative flex min-h-[68px] w-52 cursor-pointer flex-col justify-between rounded-xl border-2 px-3.5 py-2.5 text-left shadow-md transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE68A]/70 ${
            isNight
              ? status.isCompletedToday
                ? 'border-[#73563F] bg-gradient-to-b from-[#664A36] to-[#513929] text-[#FFFDF6] shadow-[0_6px_18px_rgba(0,0,0,0.35)]'
                : 'border-[#614633] bg-gradient-to-b from-[#5A402E] to-[#473123] text-[#FAF3E6] shadow-[0_6px_18px_rgba(0,0,0,0.32)] hover:from-[#684B37] hover:to-[#523A2A]'
              : status.isCompletedToday
                ? 'border-[#6E4B35] bg-gradient-to-b from-[#B3835E] to-[#986B49] text-[#FFFDF9]'
                : 'border-[#7D5840] bg-gradient-to-b from-[#C99B74] to-[#B08059] text-[#FFFDF9] hover:from-[#D2A57F] hover:to-[#B88860]'
          }`}
        >
          {/* Decorative wooden corner pins */}
          <span
            aria-hidden="true"
            className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-[#2B1B12]/65"
          />
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#2B1B12]/65"
          />

          <div className="flex items-start justify-between gap-2 pl-2">
            <span className="font-display text-[15px] font-bold leading-snug tracking-tight text-[#FFFDF6] drop-shadow-xs">
              {habit.name}
            </span>

            {/* Tactile Check / Water Indicator */}
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                status.isCompletedToday
                  ? 'border-[#BCEAD0] bg-[#529B6B] text-white shadow-[0_0_10px_rgba(134,239,172,0.45)]'
                  : status.isThirsty
                    ? 'border-[#FBE1B6]/80 bg-[#3B281D]/80 text-[#FDE68A]'
                    : 'border-[#F7E9D7]/50 bg-[#3C291E]/60 text-[#FDF8F2]/80 group-hover:bg-[#529B6B]/80'
              }`}
            >
              {status.isCompletedToday ? (
                <Check className="h-3.5 w-3.5 stroke-[2.8]" />
              ) : (
                <Droplets className="h-3.5 w-3.5" />
              )}
            </span>
          </div>

          {/* Unboxed clean metadata line on sign */}
          <div className="mt-1.5 flex items-center gap-1.5 pl-2 text-xs font-semibold text-[#F7ECDC]/90">
            <span>{speciesMeta.label}</span>
            <span aria-hidden="true">·</span>
            <span>
              {status.isThirsty
                ? 'Thirsty'
                : status.isCompletedToday
                  ? `${status.stageLabel} · Watered`
                  : status.stageLabel}
            </span>
          </div>
        </motion.button>

        {/* Bottom stake tip */}
        <div
          aria-hidden="true"
          className={`h-2.5 w-3 rounded-b-sm ${
            isNight ? 'bg-[#3F2A1E]' : 'bg-[#684733]'
          }`}
        />
      </div>

      {/* Small Flame & Streak Counter under each plant */}
      <div className="mt-1.5 flex items-center gap-1.5 text-sm font-bold">
        <StreakFlame active={status.streak > 0} isNight={isTwilightOrNight} />
        <span
          className={`tabular-nums ${
            isTwilightOrNight ? 'text-[#FAF5EA]' : 'text-[#243B28]'
          }`}
        >
          {status.streak} {status.streak === 1 ? 'day' : 'days'}
        </span>
      </div>
    </div>
  );
};

const StreakFlame: React.FC<{ active: boolean; isNight: boolean }> = ({
  active,
  isNight,
}) => (
  <svg
    width="17"
    height="19"
    viewBox="0 0 18 20"
    aria-hidden="true"
    style={
      active && isNight
        ? { filter: 'drop-shadow(0 0 6px rgba(251, 191, 36, 0.7))' }
        : undefined
    }
    className={active ? '' : 'opacity-45'}
  >
    <path
      d="M9.5 1.5 C10 4.5 13.5 6.8 14.5 10.5 C15.2 13.6 13.1 17.5 9 17.5 C4.9 17.5 2.8 14 3.5 10.3 C4 7.8 5.8 6.4 6.4 4.8 C6.8 6.2 7.8 6.8 8.3 6.2 C8.8 5.2 9.1 3.4 9.5 1.5 Z"
      fill={active ? '#F58442' : '#9AA396'}
    />
    <path
      d="M9.2 8.2 C10.6 10 11.8 11.6 11.6 13.5 C11.4 15.2 10.3 16.4 9 16.4 C7.7 16.4 6.6 15.2 6.5 13.5 C6.4 11.8 7.8 10 9.2 8.2 Z"
      fill={active ? '#FDE68A' : '#C3C9BE'}
    />
  </svg>
);
