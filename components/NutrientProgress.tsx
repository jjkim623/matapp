import { StyleSheet, View, Text } from "react-native";

interface NutrientProgressProps {
  label: string;
  consumed: number;
  recommended: number;
  unit: string;
  percent: number;
}

export function NutrientProgress({
  label,
  consumed,
  recommended,
  unit,
  percent,
}: NutrientProgressProps) {
  const displayConsumed = Math.round(consumed * 10) / 10;
  const displayRec = Math.round(recommended * 10) / 10;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.percent}>{percent}%</Text>
      </View>
      <View style={styles.barBg}>
        <View
          style={[
            styles.barFill,
            { width: `${Math.min(100, percent)}%` },
          ]}
        />
      </View>
      <Text style={styles.values}>
        {displayConsumed} / {displayRec} {unit}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8fafc",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  label: { fontSize: 16, fontWeight: "600", color: "#0f172a" },
  percent: { fontSize: 14, fontWeight: "600", color: "#2563eb" },
  barBg: {
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  barFill: {
    height: "100%",
    backgroundColor: "#2563eb",
    borderRadius: 4,
  },
  values: { fontSize: 13, color: "#64748b" },
});
