import {
  getRecommendationsForTrimester as getRecs,
  type TrimesterRecommendations,
} from "@/constants/trimesterRecommendations";

export function getRecommendationsForTrimester(
  trimester: 1 | 2 | 3
): TrimesterRecommendations {
  return getRecs(trimester);
}
