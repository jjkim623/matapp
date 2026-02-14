import { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { NUTRIENT_KEYS } from "@/constants/trimesterRecommendations";

interface ManualEntryFormProps {
  onAdd: (nutrients: Record<string, number>, name: string) => void;
}

const NUTRIENT_LABELS: Record<string, string> = {
  calories: "Calories (kcal)",
  protein: "Protein (g)",
  iron: "Iron (mg)",
  folate: "Folate (mcg)",
  calcium: "Calcium (mg)",
  vitaminD: "Vitamin D (mcg)",
  choline: "Choline (mg)",
  vitaminC: "Vitamin C (mg)",
  vitaminA: "Vitamin A (mcg RAE)",
};

export function ManualEntryForm({ onAdd }: ManualEntryFormProps) {
  const [name, setName] = useState("");
  const [nutrients, setNutrients] = useState<Record<string, string>>(
    Object.fromEntries(NUTRIENT_KEYS.map((k) => [k, ""]))
  );

  const handleAdd = () => {
    const parsed: Record<string, number> = {};
    for (const key of NUTRIENT_KEYS) {
      const v = parseFloat(nutrients[key] ?? "0");
      if (!isNaN(v)) parsed[key] = v;
    }
    if (name.trim()) {
      onAdd(parsed, name.trim());
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Food name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Greek yogurt"
        autoCapitalize="none"
      />

      {NUTRIENT_KEYS.map((key) => (
        <View key={key} style={styles.row}>
          <Text style={styles.nutrientLabel}>{NUTRIENT_LABELS[key]}</Text>
          <TextInput
            style={styles.smallInput}
            value={nutrients[key] ?? ""}
            onChangeText={(t) =>
              setNutrients((prev) => ({ ...prev, [key]: t }))
            }
            placeholder="0"
            keyboardType="decimal-pad"
          />
        </View>
      ))}

      <TouchableOpacity style={styles.btn} onPress={handleAdd}>
        <Text style={styles.btnText}>Add to today</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  label: { fontSize: 14, fontWeight: "500", color: "#334155", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  nutrientLabel: { fontSize: 14, color: "#475569", flex: 1 },
  smallInput: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    width: 80,
    textAlign: "right",
  },
  btn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
