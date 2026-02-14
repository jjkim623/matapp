import AsyncStorage from "@react-native-async-storage/async-storage";
import type { UserProfile, FoodLogEntry } from "@/types";

const PROFILE_KEY = "@nutrition_tracker/profile";
const FOOD_LOG_KEY = "@nutrition_tracker/food_log";

export async function getProfile(): Promise<UserProfile | null> {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export async function saveProfile(profile: Partial<UserProfile>): Promise<void> {
  const existing = await getProfile();
  const merged = { ...existing, ...profile } as UserProfile;
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(merged));
}

export async function getFoodLogForDate(
  date: string
): Promise<FoodLogEntry[]> {
  const raw = await AsyncStorage.getItem(FOOD_LOG_KEY);
  if (!raw) return [];
  try {
    const all: Record<string, FoodLogEntry[]> = JSON.parse(raw);
    return all[date] ?? [];
  } catch {
    return [];
  }
}

export async function addFoodEntry(entry: FoodLogEntry): Promise<void> {
  const raw = await AsyncStorage.getItem(FOOD_LOG_KEY);
  const all: Record<string, FoodLogEntry[]> = raw ? JSON.parse(raw) : {};
  const date = entry.date;
  if (!all[date]) all[date] = [];
  all[date].push(entry);
  await AsyncStorage.setItem(FOOD_LOG_KEY, JSON.stringify(all));
}
