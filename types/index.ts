export interface UserProfile {
  gestationalAgeWeeks: number;
  dueDate?: string;
}

export interface FoodLogEntry {
  date: string;
  foodId?: string;
  manualFood?: string;
  serving: string;
  nutrients: Record<string, number>;
}

export interface DailyTotals {
  [nutrientKey: string]: number;
}
