/**
 * Pregnancy nutrition recommendations derived from NIH Office of Dietary Supplements
 * "Dietary Supplements and Life Stages: Pregnancy" fact sheet.
 * Source: https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/
 *
 * Values are RDAs/AIs for ages 19-50 during pregnancy.
 * Same values used for all trimesters (NIH does not provide trimester-specific DRIs).
 */

export type NutrientKey =
  | "calories"
  | "protein"
  | "iron"
  | "folate"
  | "calcium"
  | "vitaminD"
  | "choline"
  | "vitaminC"
  | "vitaminA";

export interface NutrientRecommendation {
  value: number;
  unit: string;
  label: string;
}

export type TrimesterRecommendations = Record<
  NutrientKey,
  NutrientRecommendation
>;

const BASE_RECCOMMENDATIONS: TrimesterRecommendations = {
  calories: { value: 2600, unit: "kcal", label: "Calories" },
  protein: { value: 71, unit: "g", label: "Protein" },
  iron: { value: 27, unit: "mg", label: "Iron" },
  folate: { value: 600, unit: "mcg", label: "Folate (DFE)" },
  calcium: { value: 1000, unit: "mg", label: "Calcium" },
  vitaminD: { value: 15, unit: "mcg", label: "Vitamin D" },
  choline: { value: 450, unit: "mg", label: "Choline" },
  vitaminC: { value: 85, unit: "mg", label: "Vitamin C" },
  vitaminA: { value: 770, unit: "mcg RAE", label: "Vitamin A" },
};

export function getRecommendationsForTrimester(
  trimester: 1 | 2 | 3
): TrimesterRecommendations {
  return { ...BASE_RECCOMMENDATIONS };
}

export const NUTRIENT_KEYS: NutrientKey[] = [
  "calories",
  "protein",
  "iron",
  "folate",
  "calcium",
  "vitaminD",
  "choline",
  "vitaminC",
  "vitaminA",
];
