import {
  ComputedHabitStatus,
  FlowerSpecies,
  GardenState,
  Habit,
  PlantStage,
  TimeOfDay,
} from '../types/garden';

export const STORAGE_KEY = 'night_habit_garden_v1';
const LEGACY_KEYS = ['chandra_night_garden_v1', 'chandra_habit_garden_v1'];

export interface SpeciesMeta {
  id: FlowerSpecies;
  label: string;
  petalPrimary: string;
  petalSecondary: string;
  centerColor: string;
  glowColor: string;
  petalShape: 'round' | 'pointed' | 'layered' | 'cup' | 'trumpet';
  description: string;
}

export const FLOWER_SPECIES: Record<FlowerSpecies, SpeciesMeta> = {
  'morning-glory': {
    id: 'morning-glory',
    label: 'Moonflower',
    petalPrimary: '#86C7F7',
    petalSecondary: '#E3F4FF',
    centerColor: '#FDE68A',
    glowColor: '#7DD3FC',
    petalShape: 'trumpet',
    description: 'Luminous sky-blue evening trumpet blooms',
  },
  'meadow-daisy': {
    id: 'meadow-daisy',
    label: 'Starlight Daisy',
    petalPrimary: '#FFFDF7',
    petalSecondary: '#EFE9DC',
    centerColor: '#FBBF24',
    glowColor: '#FDE68A',
    petalShape: 'pointed',
    description: 'Crisp moonlit petals with golden heart',
  },
  'blush-peony': {
    id: 'blush-peony',
    label: 'Blush Peony',
    petalPrimary: '#F7A8BE',
    petalSecondary: '#FDE2EA',
    centerColor: '#FDE68A',
    glowColor: '#F9A8D4',
    petalShape: 'layered',
    description: 'Soft glowing blush pink petals',
  },
  'sunlit-marigold': {
    id: 'sunlit-marigold',
    label: 'Lantern Marigold',
    petalPrimary: '#FBBF5B',
    petalSecondary: '#FDE4A6',
    centerColor: '#B86927',
    glowColor: '#FCD34D',
    petalShape: 'layered',
    description: 'Warm amber-gold lantern blooms',
  },
  'serene-lotus': {
    id: 'serene-lotus',
    label: 'Night Lotus',
    petalPrimary: '#F8BDD0',
    petalSecondary: '#FFF5F8',
    centerColor: '#FDE047',
    glowColor: '#FBCFE8',
    petalShape: 'cup',
    description: 'Calm glowing rose-and-cream lotus',
  },
  'coral-poppy': {
    id: 'coral-poppy',
    label: 'Ember Poppy',
    petalPrimary: '#F69285',
    petalSecondary: '#FCD0C9',
    centerColor: '#4B413A',
    glowColor: '#FCA5A5',
    petalShape: 'round',
    description: 'Silky coral petals glowing softly',
  },
  'lavender-sprig': {
    id: 'lavender-sprig',
    label: 'Twilight Lavender',
    petalPrimary: '#C4A5EB',
    petalSecondary: '#EAE0FA',
    centerColor: '#9D7AD2',
    glowColor: '#D8B4FE',
    petalShape: 'cup',
    description: 'Fragrant violet-lilac twilight spikes',
  },
  'wild-tulip': {
    id: 'wild-tulip',
    label: 'Moon Tulip',
    petalPrimary: '#FA9EB0',
    petalSecondary: '#FEE5EA',
    centerColor: '#FDE68A',
    glowColor: '#FDA4AF',
    petalShape: 'cup',
    description: 'Gentle rose-pink glowing tulip cup',
  },
};

export const SPECIES_LIST: SpeciesMeta[] = Object.values(FLOWER_SPECIES);

export const STAGE_LABELS: Record<PlantStage, string> = {
  0: 'Seed',
  1: 'Sprout',
  2: 'Small plant',
  3: 'Bud',
  4: 'Full bloom',
};

export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return formatLocalDate(dt);
}

export function getEffectiveTodayStr(dayOffset: number): string {
  const base = formatLocalDate(new Date());
  return dayOffset === 0 ? base : addDays(base, dayOffset);
}

export function createInitialGardenState(): GardenState {
  const today = formatLocalDate(new Date());
  return {
    userName: 'Buddy',
    dayOffset: 0,
    skyPreference: 'night',
    habits: [
      {
        id: 'habit-water',
        name: 'Drink 8 glasses of water',
        species: 'morning-glory',
        completedDates: [],
        growthTicks: 0,
        createdDate: today,
      },
      {
        id: 'habit-steps',
        name: 'Walk 5,000 steps',
        species: 'meadow-daisy',
        completedDates: [],
        growthTicks: 0,
        createdDate: today,
      },
      {
        id: 'habit-nophone',
        name: 'No phone for the first hour',
        species: 'blush-peony',
        completedDates: [],
        growthTicks: 0,
        createdDate: today,
      },
      {
        id: 'habit-ai',
        name: 'Learn one new thing with AI',
        species: 'sunlit-marigold',
        completedDates: [],
        growthTicks: 0,
        createdDate: today,
      },
      {
        id: 'habit-meditate',
        name: 'Meditate 5 minutes',
        species: 'serene-lotus',
        completedDates: [],
        growthTicks: 0,
        createdDate: today,
      },
    ],
  };
}

export function loadGardenState(): GardenState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GardenState>;
      if (Array.isArray(parsed.habits)) {
        const cleanName =
          parsed.userName &&
          parsed.userName !== 'Chandra' &&
          parsed.userName !== 'Friend'
            ? parsed.userName
            : 'Buddy';
        return {
          userName: cleanName,
          dayOffset: typeof parsed.dayOffset === 'number' ? parsed.dayOffset : 0,
          skyPreference: parsed.skyPreference || 'night',
          habits: parsed.habits,
        };
      }
    }

    // Migrate habits from earlier garden keys while defaulting to Buddy and night garden
    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const parsed = JSON.parse(legacyRaw) as Partial<GardenState>;
        if (Array.isArray(parsed.habits)) {
          const cleanName =
            parsed.userName &&
            parsed.userName !== 'Chandra' &&
            parsed.userName !== 'Friend'
              ? parsed.userName
              : 'Buddy';
          return {
            userName: cleanName,
            dayOffset: typeof parsed.dayOffset === 'number' ? parsed.dayOffset : 0,
            skyPreference: 'night',
            habits: parsed.habits,
          };
        }
      }
    }

    return createInitialGardenState();
  } catch {
    return createInitialGardenState();
  }
}

export function saveGardenState(state: GardenState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function computeHabitStatus(
  habit: Habit,
  todayStr: string
): ComputedHabitStatus {
  const dateSet = new Set(habit.completedDates);
  const isCompletedToday = dateSet.has(todayStr);

  let streak = 0;
  let cursor = isCompletedToday ? todayStr : addDays(todayStr, -1);
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  const stage = Math.min(4, Math.max(0, habit.growthTicks)) as PlantStage;
  const yesterdayStr = addDays(todayStr, -1);
  const isThirsty =
    !isCompletedToday &&
    habit.createdDate < todayStr &&
    !dateSet.has(yesterdayStr);

  return {
    stage,
    stageLabel: STAGE_LABELS[stage],
    streak,
    isCompletedToday,
    isThirsty,
    hasButterflies: streak >= 7,
  };
}

export function calculateGardenScore(
  habits: Habit[],
  todayStr: string
): number {
  if (habits.length === 0) return 0;

  let todayCount = 0;
  let stageSum = 0;
  let streakSum = 0;
  let thirstyPenalty = 0;

  for (const h of habits) {
    const status = computeHabitStatus(h, todayStr);
    if (status.isCompletedToday) todayCount += 1;
    stageSum += status.stage / 4;
    streakSum += Math.min(status.streak, 7) / 7;
    if (status.isThirsty) thirstyPenalty += 1;
  }

  const n = habits.length;
  const todayPoints = (todayCount / n) * 45;
  const stagePoints = (stageSum / n) * 30;
  const streakPoints = (streakSum / n) * 25;
  const penalty = (thirstyPenalty / n) * 10;

  return Math.max(
    0,
    Math.min(100, Math.round(todayPoints + stagePoints + streakPoints - penalty))
  );
}

export function getHappyLine(
  score: number,
  habits: Habit[],
  todayStr: string
): string {
  if (habits.length === 0) {
    return 'Your moonlit garden bed is ready — plant a habit seed beneath the stars.';
  }

  const statuses = habits.map((h) => computeHabitStatus(h, todayStr));
  const anyThirsty = statuses.some((s) => s.isThirsty);
  const allDoneToday = statuses.every((s) => s.isCompletedToday);
  const butterflyCount = statuses.filter((s) => s.hasButterflies).length;

  if (score === 100 || (allDoneToday && butterflyCount === habits.length)) {
    return 'Pure magic — every night bloom is aglow, fireflies are dancing, and butterflies have arrived!';
  }
  if (anyThirsty && !allDoneToday) {
    return 'A few leaves look sleepy and thirsty — one gentle tap will brighten them back up.';
  }
  if (allDoneToday && score >= 75) {
    return 'Every flower is watered and glowing softly under the moonlit sky.';
  }
  if (score === 0) {
    return 'Five quiet seeds rest in the cool soil as fireflies drift overhead.';
  }
  if (score < 30) {
    return 'A gentle glow begins — tender sprouts are unfolding beneath the stars.';
  }
  if (score < 60) {
    return 'Soft luminous leaves are rising across the meadow. Your rhythm is taking root.';
  }
  if (score < 85) {
    return 'Glowing flower buds are swelling with light — the whole night garden feels alive.';
  }
  return 'Your night garden is radiant in full luminous bloom beneath the stars.';
}

export function getResolvedTimeOfDay(
  preference: 'auto' | TimeOfDay,
  hourOverride?: number
): TimeOfDay {
  if (preference !== 'auto') return preference;
  const hour = hourOverride ?? new Date().getHours();
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

export function getGreeting(userName: string, timeOfDay: TimeOfDay): string {
  switch (timeOfDay) {
    case 'morning':
      return `Good morning, ${userName}`;
    case 'day':
      return `Good afternoon, ${userName}`;
    case 'evening':
      return `Good evening, ${userName}`;
    case 'night':
      return `Beneath the stars, ${userName}`;
  }
}

export function fastForwardGardenWeek(state: GardenState): GardenState {
  const newDayOffset = state.dayOffset + 7;
  const newToday = getEffectiveTodayStr(newDayOffset);

  const updatedHabits = state.habits.map((habit) => {
    const existing = new Set(habit.completedDates);
    let added = 0;
    for (let i = 6; i >= 0; i--) {
      const d = addDays(newToday, -i);
      if (!existing.has(d)) {
        existing.add(d);
        added += 1;
      }
    }
    return {
      ...habit,
      completedDates: Array.from(existing).sort(),
      growthTicks: Math.max(4, habit.growthTicks + added),
    };
  });

  return {
    ...state,
    dayOffset: newDayOffset,
    habits: updatedHabits,
  };
}

export function simulateMissedDay(state: GardenState): GardenState {
  const newDayOffset = state.dayOffset + 2;
  return {
    ...state,
    dayOffset: newDayOffset,
  };
}
