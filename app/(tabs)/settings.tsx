import { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { getProfile, saveProfile } from "@/lib/storage";

export default function SettingsScreen() {
  const [weeks, setWeeks] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getProfile().then((p) => {
      if (p?.gestationalAgeWeeks != null) {
        setWeeks(String(p.gestationalAgeWeeks));
      }
    });
  }, []);

  const handleSave = async () => {
    const w = parseInt(weeks, 10);
    if (isNaN(w) || w < 1 || w > 42) {
      return;
    }
    await saveProfile({ gestationalAgeWeeks: w });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Gestational Age</Text>
      <Text style={styles.hint}>
        Enter your baby's current gestational age in weeks (1–42).
      </Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={weeks}
          onChangeText={setWeeks}
          placeholder="e.g. 24"
          keyboardType="number-pad"
          maxLength={2}
        />
        <Text style={styles.unit}>weeks</Text>
      </View>
      <TouchableOpacity
        style={[styles.btn, saved && styles.btnSaved]}
        onPress={handleSave}
      >
        <Text style={styles.btnText}>{saved ? "Saved!" : "Save"}</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sources</Text>
        <Text style={styles.sourceText}>
          Nutrient recommendations from NIH Office of Dietary Supplements.
        </Text>
        <TouchableOpacity
          onPress={() =>
            Linking.openURL(
              "https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/"
            )
          }
        >
          <Text style={styles.link}>View NIH ODS Pregnancy Fact Sheet</Text>
        </TouchableOpacity>
        <Text style={[styles.sourceText, { marginTop: 12 }]}>
          Food safety guidance from CDC.
        </Text>
        <TouchableOpacity
          onPress={() =>
            Linking.openURL(
              "https://www.cdc.gov/food-safety/foods/pregnant-women.html"
            )
          }
        >
          <Text style={styles.link}>View CDC Safer Food Choices</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This app is not a substitute for medical advice. Always consult your
          healthcare provider about your nutrition during pregnancy.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: "700", color: "#0f172a" },
  hint: { fontSize: 14, color: "#64748b", marginTop: 4, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    width: 80,
    marginRight: 8,
  },
  unit: { fontSize: 16, color: "#64748b" },
  btn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  btnSaved: { backgroundColor: "#22c55e" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  section: { marginTop: 32 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#0f172a", marginBottom: 8 },
  sourceText: { fontSize: 14, color: "#475569" },
  link: { fontSize: 14, color: "#2563eb", marginTop: 4 },
  disclaimer: {
    marginTop: 24,
    backgroundColor: "#fef3c7",
    padding: 12,
    borderRadius: 8,
  },
  disclaimerText: { fontSize: 12, color: "#92400e" },
});
