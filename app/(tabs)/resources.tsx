import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking } from "react-native";

export default function ResourcesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Safe Eating During Pregnancy</Text>
      <Text style={styles.intro}>
        Guidance curated from CDC. Foods to avoid and safer alternatives.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Foods to Avoid</Text>
        <Text style={styles.bullet}>• Unpasteurized milk and cheeses</Text>
        <Text style={styles.bullet}>• Raw or undercooked eggs, meat, seafood</Text>
        <Text style={styles.bullet}>• Refrigerated pâtés or meat spreads</Text>
        <Text style={styles.bullet}>• Refrigerated smoked seafood (unless in a cooked dish)</Text>
        <Text style={styles.bullet}>• Raw sprouts (alfalfa, clover, radish, mung bean)</Text>
        <Text style={styles.bullet}>• Unpasteurized juice or cider</Text>
        <Text style={styles.bullet}>• Deli meats and hot dogs (unless heated until steaming)</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Safer Choices</Text>
        <Text style={styles.bullet}>• Pasteurized milk, cheese, and juice</Text>
        <Text style={styles.bullet}>• Fully cooked eggs, meat, and seafood</Text>
        <Text style={styles.bullet}>• Canned or shelf-stable pâtés and spreads</Text>
        <Text style={styles.bullet}>• Canned smoked seafood (e.g., salmon, tuna)</Text>
        <Text style={styles.bullet}>• Cooked sprouts</Text>
        <Text style={styles.bullet}>• Heated deli meats until steaming</Text>
      </View>

      <TouchableOpacity
        style={styles.linkBtn}
        onPress={() =>
          Linking.openURL(
            "https://www.cdc.gov/food-safety/foods/pregnant-women.html"
          )
        }
      >
        <Text style={styles.linkBtnText}>Learn more at CDC</Text>
      </TouchableOpacity>

      <View style={styles.attribution}>
        <Text style={styles.attributionText}>
          Food safety guidance from CDC. Source:{" "}
          <Text
            style={styles.inlineLink}
            onPress={() =>
              Linking.openURL(
                "https://www.cdc.gov/food-safety/foods/pregnant-women.html"
              )
            }
          >
            Safer Food Choices for Pregnant Women
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: "700", color: "#0f172a" },
  intro: { fontSize: 14, color: "#64748b", marginTop: 4, marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: "#0f172a", marginBottom: 8 },
  bullet: { fontSize: 14, color: "#475569", marginBottom: 4, lineHeight: 22 },
  linkBtn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  linkBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  attribution: { marginTop: 24, padding: 12, backgroundColor: "#f8fafc", borderRadius: 8 },
  attributionText: { fontSize: 12, color: "#64748b" },
  inlineLink: { color: "#2563eb" },
});
