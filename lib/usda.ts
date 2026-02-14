/**
 * USDA FoodData Central API client.
 * API key from https://api.data.gov/signup/
 * Set EXPO_PUBLIC_USDA_API_KEY in .env or app.json extra.
 */

const API_BASE = "https://api.nal.usda.gov/fdc/v1";
const API_KEY = process.env.EXPO_PUBLIC_USDA_API_KEY ?? "";

// USDA nutrient IDs to our keys (FDC standard IDs)
const NUTRIENT_MAP: Record<number, string> = {
  208: "calories",
  203: "protein",
  301: "calcium",
  320: "vitaminA",
  328: "vitaminD",
  401: "vitaminC",
  417: "folate",
  421: "choline",
  303: "iron",
};

export interface USDAFood {
  fdcId: number;
  description: string;
  foodNutrients?: Array<{
    nutrientId?: number;
    nutrientName?: string;
    value: number;
    unitName?: string;
  }>;
}

export interface SearchResult {
  fdcId: number;
  description: string;
  foodNutrients?: USDAFood["foodNutrients"];
}

export async function searchFoods(
  query: string,
  pageSize = 20
): Promise<SearchResult[]> {
  if (!API_KEY) {
    throw new Error("USDA API key not configured. Set EXPO_PUBLIC_USDA_API_KEY.");
  }
  const url = `${API_BASE}/foods/search?api_key=${API_KEY}&query=${encodeURIComponent(
    query
  )}&pageSize=${pageSize}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`USDA API error: ${res.status}`);
  const data = (await res.json()) as { foods?: SearchResult[] };
  return data.foods ?? [];
}

export async function getFoodDetails(fdcId: number): Promise<USDAFood | null> {
  if (!API_KEY) return null;
  const url = `${API_BASE}/food/${fdcId}?api_key=${API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  return (await res.json()) as USDAFood;
}

export function extractNutrients(food: USDAFood): Record<string, number> {
  const out: Record<string, number> = {};
  const nutrients = food.foodNutrients ?? [];
  for (const n of nutrients) {
    const id = (n as any).nutrientId ?? (n as any).nutrientNumber;
    const val = (n as any).value ?? (n as any).amount;
    if (id && typeof val === "number" && NUTRIENT_MAP[id]) {
      out[NUTRIENT_MAP[id]] = val;
    }
  }
  return out;
}
