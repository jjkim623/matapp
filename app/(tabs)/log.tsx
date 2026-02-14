import { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { addFoodEntry } from "@/lib/storage";
import { FoodSearch } from "@/components/FoodSearch";
import { ManualEntryForm } from "@/components/ManualEntryForm";

type LogMode = "search" | "manual";

export default function LogScreen() {
  const [mode, setMode] = useState<LogMode>("search");
  const router = useRouter();

  const handleAddFromSearch = async (nutrients: Record<string, number>, name: string) => {
    await addFoodEntry({
      date: new Date().toISOString().split("T")[0],
      foodId: name,
      nutrients,
      serving: "1 serving",
    });
    router.replace("/(tabs)");
  };

  const handleAddManual = async (nutrients: Record<string, number>, name: string) => {
    await addFoodEntry({
      date: new Date().toISOString().split("T")[0],
      manualFood: name,
      nutrients,
      serving: "1 serving",
    });
    router.replace("/(tabs)");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.toggle}>
        <TouchableOpacity
          style={[styles.toggleBtn, mode === "search" && styles.toggleBtnActive]}
          onPress={() => setMode("search")}
        >
          <Text style={[styles.toggleText, mode === "search" && styles.toggleTextActive]}>
            Search
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, mode === "manual" && styles.toggleBtnActive]}
          onPress={() => setMode("manual")}
        >
          <Text style={[styles.toggleText, mode === "manual" && styles.toggleTextActive]}>
            Manual
          </Text>
        </TouchableOpacity>
      </View>

      {mode === "search" ? (
        <FoodSearch onAdd={handleAddFromSearch} />
      ) : (
        <ManualEntryForm onAdd={handleAddManual} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 16, paddingBottom: 32 },
  toggle: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#f1f5f9",
    borderRadius: 8,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 6,
  },
  toggleBtnActive: { backgroundColor: "#fff", shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  toggleText: { fontSize: 15, color: "#64748b" },
  toggleTextActive: { color: "#2563eb", fontWeight: "600" },
});
