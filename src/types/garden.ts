export type FlowerSpecies =
  | 'morning-glory'
  | 'meadow-daisy'
  | 'blush-peony'
  | 'sunlit-marigold'
  | 'serene-lotus'
  | 'coral-poppy'
  | 'lavender-sprig'
  | 'wild-tulip';

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night';

export type PlantStage = 0 | 1 | 2 | 3 | 4;
// 0: Seed, 1: Sprout, 2: Small Plant, 3: Bud, 4: Full Bloom

export interface Habit {
  id: string;
  name: string;
  species: FlowerSpecies;
  /** Array of YYYY-MM-DD strings when this habit was ticked */
  completedDates: string[];
  /** Number of growth ticks accumulated (clamped visually to stage 4, never resets on missed days) */
  growthTicks: number;
  /** Date string (YYYY-MM-DD) when the habit was planted */
  createdDate: string;
}

export interface GardenState {
  userName: string;
  habits: Habit[];
  /** Optional day offset for demo controls ("Fast-forward a week" / "Simulate missed day") */
  dayOffset: number;
  /** 'auto' uses local clock, otherwise overrides sky for preview */
  skyPreference: 'auto' | TimeOfDay;
}

export interface ComputedHabitStatus {
  stage: PlantStage;
  stageLabel: string;
  streak: number;
  isCompletedToday: boolean;
  isThirsty: boolean;
  hasButterflies: boolean;
}
