import { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { searchFoods, extractNutrients, type SearchResult } from "@/lib/usda";

interface FoodSearchProps {
  onAdd: (nutrients: Record<string, number>, name: string) => void;
}

export function FoodSearch({ onAdd }: FoodSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const foods = await searchFoods(query.trim(), 15);
      setResults(foods);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Search failed";
      setError(msg);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (item: SearchResult) => {
    const nutrients = extractNutrients(item as any);
    if (Object.keys(nutrients).length === 0) {
      Alert.alert(
        "Limited data",
        "This food has limited nutrient data. Consider using Manual entry for more accurate values."
      );
    }
    onAdd(nutrients, item.description);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Search USDA database..."
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.searchBtnText}>Search</Text>
          )}
        </TouchableOpacity>
      </View>

      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.fdcId)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.resultItem}
            onPress={() => handleSelect(item)}
          >
            <Text style={styles.resultText} numberOfLines={2}>
              {item.description}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading && query.trim() ? (
            <Text style={styles.empty}>No results. Try a different search.</Text>
          ) : null
        }
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, minHeight: 300 },
  searchRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  searchBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 8,
    minWidth: 80,
  },
  searchBtnText: { color: "#fff", fontWeight: "600" },
  error: { fontSize: 13, color: "#dc2626", marginBottom: 8 },
  list: { flex: 1 },
  resultItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  resultText: { fontSize: 15, color: "#334155" },
  empty: { fontSize: 14, color: "#64748b", textAlign: "center", marginTop: 24 },
});
