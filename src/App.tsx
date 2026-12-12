import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Droplets,
  FastForward,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { FlowerSpecies, GardenState, TimeOfDay } from './types/garden';
import {
  calculateGardenScore,
  computeHabitStatus,
  createInitialGardenState,
  fastForwardGardenWeek,
  getEffectiveTodayStr,
  getGreeting,
  getHappyLine,
  getResolvedTimeOfDay,
  loadGardenState,
  saveGardenState,
  simulateMissedDay,
} from './utils/gardenLogic';
import { GardenSky } from './components/GardenSky';
import { HabitPlot } from './components/HabitPlot';
import { HabitManagerModal } from './components/HabitManagerModal';

const SKY_OPTIONS: Array<{
  value: 'auto' | TimeOfDay;
  label: string;
  icon?: React.ReactNode;
}> = [
  { value: 'night', label: 'Night', icon: <Moon className="h-3.5 w-3.5" /> },
  { value: 'morning', label: 'Dawn', icon: <Sunrise className="h-3.5 w-3.5" /> },
  { value: 'day', label: 'Day', icon: <Sun className="h-3.5 w-3.5" /> },
  { value: 'evening', label: 'Sunset', icon: <Sunset className="h-3.5 w-3.5" /> },
  { value: 'auto', label: 'Auto' },
];

export default function App() {
  const [garden, setGarden] = useState<GardenState>(() => loadGardenState());
  const [burstMap, setBurstMap] = useState<Record<string, number>>({});
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [currentHour, setCurrentHour] = useState(() => new Date().getHours());

  useEffect(() => {
    saveGardenState(garden);
  }, [garden]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentHour(new Date().getHours());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const todayStr = useMemo(
    () => getEffectiveTodayStr(garden.dayOffset),
    [garden.dayOffset]
  );

  const timeOfDay = useMemo(
    () => getResolvedTimeOfDay(garden.skyPreference, currentHour),
    [garden.skyPreference, currentHour]
  );

  const statuses = useMemo(() => {
    const map: Record<string, ReturnType<typeof computeHabitStatus>> = {};
    for (const h of garden.habits) {
      map[h.id] = computeHabitStatus(h, todayStr);
    }
    return map;
  }, [garden.habits, todayStr]);

  const gardenScore = useMemo(
    () => calculateGardenScore(garden.habits, todayStr),
    [garden.habits, todayStr]
  );

  const happyLine = useMemo(
    () => getHappyLine(gardenScore, garden.habits, todayStr),
    [gardenScore, garden.habits, todayStr]
  );

  const completedTodayCount = useMemo(
    () =>
      garden.habits.filter((h) => statuses[h.id]?.isCompletedToday).length,
    [garden.habits, statuses]
  );

  const allWateredToday =
    garden.habits.length > 0 && completedTodayCount === garden.habits.length;

  const triggerBurstForIds = (ids: string[]) => {
    if (ids.length === 0) return;
    ids.forEach((id, idx) => {
      window.setTimeout(() => {
        setBurstMap((prev) => ({
          ...prev,
          [id]: (prev[id] || 0) + 1,
        }));
      }, idx * 80);
    });
  };

  const handleToggleHabitToday = (habitId: string) => {
    let didWater = false;

    setGarden((prev) => {
      const targetToday = getEffectiveTodayStr(prev.dayOffset);
      const nextHabits = prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const alreadyDone = h.completedDates.includes(targetToday);

        if (alreadyDone) {
          return {
            ...h,
            completedDates: h.completedDates.filter((d) => d !== targetToday),
            growthTicks: Math.max(0, h.growthTicks - 1),
          };
        } else {
          didWater = true;
          return {
            ...h,
            completedDates: [...h.completedDates, targetToday].sort(),
            growthTicks: h.growthTicks + 1,
          };
        }
      });

      return { ...prev, habits: nextHabits };
    });

    if (didWater) {
      triggerBurstForIds([habitId]);
    }
  };

  const handleWaterAll = () => {
    const newlyWateredIds: string[] = [];

    setGarden((prev) => {
      const targetToday = getEffectiveTodayStr(prev.dayOffset);
      const nextHabits = prev.habits.map((h) => {
        if (h.completedDates.includes(targetToday)) return h;
        newlyWateredIds.push(h.id);
        return {
          ...h,
          completedDates: [...h.completedDates, targetToday].sort(),
          growthTicks: h.growthTicks + 1,
        };
      });

      return { ...prev, habits: nextHabits };
    });

    triggerBurstForIds(newlyWateredIds);
  };

  const handleFastForwardWeek = () => {
    const allIds = garden.habits.map((h) => h.id);
    setGarden((prev) => fastForwardGardenWeek(prev));
    triggerBurstForIds(allIds);
  };

  const handleSimulateMissedDay = () => {
    setGarden((prev) => simulateMissedDay(prev));
  };

  const handleResetGarden = () => {
    setGarden(createInitialGardenState());
    setBurstMap({});
  };

  const handleAddHabit = (name: string, species: FlowerSpecies) => {
    const newId = `habit-${Date.now()}`;
    setGarden((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: newId,
          name,
          species,
          completedDates: [],
          growthTicks: 0,
          createdDate: getEffectiveTodayStr(prev.dayOffset),
        },
      ],
    }));
  };

  const handleRemoveHabit = (id: string) => {
    setGarden((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }));
  };

  const handleUpdateUserName = (rawName: string) => {
    const cleaned = rawName.slice(0, 32);
    setGarden((prev) => ({
      ...prev,
      userName: cleaned.trim().length > 0 ? cleaned : 'Buddy',
    }));
  };

  const isNight = timeOfDay === 'night';
  const isEvening = timeOfDay === 'evening';
  const isDarkSky = isNight || isEvening;
  const ringCircumference = 2 * Math.PI * 26;
  const ringOffset =
    ringCircumference - (gardenScore / 100) * ringCircumference;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Dynamic Sky + Moonlit Hills + Fireflies */}
      <GardenSky timeOfDay={timeOfDay} />

      {/* Main Content Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-5 pb-10 sm:px-8 sm:pt-7">
        {/* Top Brand & Sky Switcher */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span
            className={`font-display text-base font-bold tracking-tight sm:text-lg ${
              isDarkSky ? 'text-[#FAF5EA]' : 'text-[#283B2B]'
            }`}
          >
            {isNight ? 'Night Garden' : 'Morning Garden'}
          </span>

          <div
            role="group"
            aria-label="Sky time of day"
            className={`flex items-center gap-0.5 rounded-xl border p-1 backdrop-blur-md ${
              isDarkSky
                ? 'border-[#394D77]/70 bg-[#15203B]/80'
                : 'border-[#DFD5C5]/70 bg-[#FDF8F2]/80'
            }`}
          >
            {SKY_OPTIONS.map((opt) => {
              const active = garden.skyPreference === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setGarden((prev) => ({ ...prev, skyPreference: opt.value }))
                  }
                  className={`flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E9C6B] ${
                    active
                      ? 'bg-[#5E9C6B] text-white shadow-xs'
                      : isDarkSky
                        ? 'text-[#C9D5E8] hover:bg-[#23335A]'
                        : 'text-[#4C5C4E] hover:bg-[#EFE6D8]'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Greeting & Garden Score Card */}
        <header
          className={`rounded-3xl border px-6 py-5 shadow-md backdrop-blur-md transition-colors sm:px-8 sm:py-6 ${
            isNight
              ? 'border-[#384B73]/75 bg-[#15213D]/82 text-[#F5EFE4]'
              : 'border-[#EAE0D0]/90 bg-[#FDF8F2]/88 text-[#253628]'
          }`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h1
                className={`font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                  isNight ? 'text-[#FFF9EE]' : 'text-[#253628]'
                }`}
              >
                {getGreeting(garden.userName, timeOfDay)}
              </h1>
              <p
                className={`max-w-xl text-base leading-relaxed ${
                  isNight ? 'text-[#CED8E6]' : 'text-[#4F6152]'
                }`}
              >
                {happyLine}
              </p>
              <p
                className={`pt-0.5 text-xs font-semibold ${
                  isNight ? 'text-[#A2B3CC]' : 'text-[#6E7E70]'
                }`}
              >
                <span className="tabular-nums">
                  {completedTodayCount} of {garden.habits.length}
                </span>{' '}
                habits watered today
                {garden.dayOffset > 0 && (
                  <>
                    {' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="tabular-nums">
                      Day +{garden.dayOffset} preview
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Garden Score Ring */}
            <div
              className={`flex items-center gap-4 self-start rounded-2xl border px-4 py-3 sm:self-center ${
                isNight
                  ? 'border-[#34466E] bg-[#101930]/85'
                  : 'border-[#EFE5D7] bg-[#FFFDF9]/90'
              }`}
            >
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke={isNight ? '#28385C' : '#E8DFD1'}
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke={isNight ? '#84CC97' : '#6B9E78'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    initial={false}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <span
                  className={`font-display absolute text-lg font-bold tabular-nums ${
                    isNight ? 'text-[#FFF9EE]' : 'text-[#253628]'
                  }`}
                >
                  {gardenScore}
                </span>
              </div>
              <div>
                <div
                  className={`font-display text-sm font-bold ${
                    isNight ? 'text-[#FFF9EE]' : 'text-[#253628]'
                  }`}
                >
                  Garden score
                </div>
                <div
                  className={`text-xs font-semibold tabular-nums ${
                    isNight ? 'text-[#B2C2D9]' : 'text-[#6B7A6C]'
                  }`}
                >
                  {gardenScore} out of 100
                </div>
              </div>
            </div>
          </div>

          {/* Primary Garden Controls */}
          <div
            className={`mt-5 flex flex-wrap items-center gap-2.5 border-t pt-4 ${
              isNight ? 'border-[#2B3B60]' : 'border-[#EFE5D7]'
            }`}
          >
            <button
              type="button"
              onClick={handleWaterAll}
              disabled={allWateredToday || garden.habits.length === 0}
              className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl bg-[#5E9C6B] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#4F8A5B] active:scale-[0.98] disabled:cursor-default disabled:bg-[#4B7558]/70 disabled:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC97] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <Droplets className="h-4 w-4" />
              <span>{allWateredToday ? 'All watered today' : 'Water all'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsManagerOpen(true)}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC97] whitespace-nowrap shrink-0 ${
                isNight
                  ? 'border-[#394D77] bg-[#1C2B4D] text-[#F4EFE6] hover:bg-[#243761]'
                  : 'border-[#DFD2C0] bg-[#FFFDF9] text-[#354637] hover:bg-[#F7EFE4]'
              }`}
            >
              <Plus className="h-4 w-4 text-[#7CC48E]" />
              <span>Add or remove habits</span>
            </button>

            <button
              type="button"
              onClick={handleFastForwardWeek}
              disabled={garden.habits.length === 0}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8] whitespace-nowrap shrink-0 ${
                isNight
                  ? 'border-[#6D475B] bg-[#3B2638] text-[#FCE2E8] hover:bg-[#4B3047]'
                  : 'border-[#F2C6CF] bg-[#FCEBEE] text-[#6E3B46] hover:bg-[#FADCE2]'
              }`}
            >
              <FastForward className="h-4 w-4" />
              <span>Fast-forward a week</span>
            </button>

            {/* Quiet Secondary Demo Helpers */}
            <div
              className={`ml-auto flex items-center gap-3 text-xs font-semibold ${
                isNight ? 'text-[#B2C2D9]' : 'text-[#5E6D5F]'
              }`}
            >
              <button
                type="button"
                onClick={handleSimulateMissedDay}
                disabled={garden.habits.length === 0}
                className={`min-h-[36px] cursor-pointer underline-offset-4 hover:underline disabled:opacity-40 whitespace-nowrap ${
                  isNight ? 'hover:text-[#FFF9EE]' : 'hover:text-[#293B2C]'
                }`}
              >
                Simulate missed day
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleResetGarden}
                className={`flex min-h-[36px] cursor-pointer items-center gap-1 underline-offset-4 hover:underline whitespace-nowrap ${
                  isNight ? 'hover:text-[#FFF9EE]' : 'hover:text-[#293B2C]'
                }`}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </header>

        {/* Living Flower Garden Bed */}
        <main className="mt-auto flex flex-1 flex-col justify-end pt-10 sm:pt-14">
          {garden.habits.length === 0 ? (
            <div
              className={`mx-auto my-12 max-w-md rounded-3xl border px-6 py-8 text-center backdrop-blur-md ${
                isNight
                  ? 'border-[#384B73] bg-[#15213D]/88 text-[#FAF4E8]'
                  : 'border-[#EAE0D0] bg-[#FDF8F2]/90 text-[#293B2C]'
              }`}
            >
              <h2 className="font-display text-xl font-bold">
                An open patch of moonlit earth
              </h2>
              <p
                className={`mt-2 text-sm ${
                  isNight ? 'text-[#C2CEE0]' : 'text-[#586959]'
                }`}
              >
                Plant a daily habit seed to watch your first glowing flower sprout and bloom.
              </p>
              <button
                type="button"
                onClick={() => setIsManagerOpen(true)}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl bg-[#5E9C6B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#4F8A5B]"
              >
                <Plus className="h-4 w-4" />
                <span>Plant a habit</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-end justify-center gap-x-6 gap-y-8 sm:gap-x-8 lg:gap-x-6">
              {garden.habits.map((habit) => (
                <HabitPlot
                  key={habit.id}
                  habit={habit}
                  status={statuses[habit.id]}
                  burstKey={burstMap[habit.id] || 0}
                  timeOfDay={timeOfDay}
                  onToggleToday={handleToggleHabitToday}
                />
              ))}
            </div>
          )}

          {/* Quiet Garden Hint */}
          <p
            className={`mt-6 text-center text-xs font-semibold ${
              isDarkSky ? 'text-[#EAE5D8]/85' : 'text-[#26402A]/80'
            }`}
          >
            Tap any wooden sign to water a habit for today · Reach a 7-day streak to invite butterflies
          </p>
        </main>
      </div>

      {/* Add / Remove Habits Modal */}
      <HabitManagerModal
        isOpen={isManagerOpen}
        habits={garden.habits}
        userName={garden.userName}
        isNight={isNight}
        onClose={() => setIsManagerOpen(false)}
        onAddHabit={handleAddHabit}
        onRemoveHabit={handleRemoveHabit}
        onUpdateUserName={handleUpdateUserName}
      />
    </div>
  );
}
