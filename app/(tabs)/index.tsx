import { StyleSheet, View, Text, ScrollView } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getProfile, getFoodLogForDate } from "@/lib/storage";
import { getRecommendationsForTrimester } from "@/lib/recommendations";
import { NutrientProgress } from "@/components/NutrientProgress";

const TODAY = new Date().toISOString().split("T")[0];

export default function TodayScreen() {
  const [gestationalAge, setGestationalAge] = useState<number | null>(null);
  const [totals, setTotals] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const profile = await getProfile();
    setGestationalAge(profile?.gestationalAgeWeeks ?? null);

    const log = await getFoodLogForDate(TODAY);
    const sums: Record<string, number> = {};
    for (const entry of log) {
      for (const [key, val] of Object.entries(entry.nutrients)) {
        sums[key] = (sums[key] ?? 0) + (typeof val === "number" ? val : 0);
      }
    }
    setTotals(sums);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading...</Text>
      </View>
    );
  }

  if (gestationalAge === null) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.prompt}>
          Set your baby's gestational age in Settings to see your daily nutrition
          recommendations.
        </Text>
      </ScrollView>
    );
  }

  const trimester =
    gestationalAge <= 13 ? 1 : gestationalAge <= 26 ? 2 : 3;
  const recs = getRecommendationsForTrimester(trimester);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Today's Progress</Text>
      <Text style={styles.subtitle}>
        Week {gestationalAge} • Trimester {trimester}
      </Text>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Values are for informational use only. Confirm with a healthcare
          provider.
        </Text>
      </View>

      {Object.entries(recs).map(([key, { value, unit, label }]) => {
        const consumed = totals[key] ?? 0;
        const pct =
          value > 0 ? Math.min(100, Math.round((consumed / value) * 100)) : 0;
        return (
          <NutrientProgress
            key={key}
            label={label}
            consumed={consumed}
            recommended={value}
            unit={unit}
            percent={pct}
          />
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 16, paddingBottom: 32 },
  loading: { textAlign: "center", marginTop: 40, fontSize: 16 },
  prompt: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    marginTop: 40,
    paddingHorizontal: 24,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#0f172a" },
  subtitle: { fontSize: 14, color: "#64748b", marginTop: 4, marginBottom: 16 },
  disclaimer: {
    backgroundColor: "#fef3c7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  disclaimerText: {
    fontSize: 12,
    color: "#92400e",
  },
});
