import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  MemoryEntry,
  loadMemories,
  deleteMemory,
  clearMemories,
  loadSettings,
  saveSettings,
  AppSettings,
  DEFAULT_SETTINGS,
} from "@/lib/store";

function MemoryCard({
  entry,
  onDelete,
}: {
  entry: MemoryEntry;
  onDelete: (id: string) => void;
}) {
  const date = new Date(entry.createdAt);
  const dateStr = date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  const timeStr = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardMeta}>
          <IconSymbol name="cpu" size={14} color="#F5A623" />
          <Text style={styles.cardDate}>{dateStr} · {timeStr}</Text>
        </View>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => onDelete(entry.id)}
        >
          <IconSymbol name="trash.fill" size={16} color="#EF4444" />
        </TouchableOpacity>
      </View>
      <Text style={styles.cardContent} numberOfLines={4}>
        {entry.content}
      </Text>
      {entry.tags.length > 0 && (
        <View style={styles.tags}>
          {entry.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function MemoryScreen() {
  const [memories, setMemories] = useState<MemoryEntry[]>([]);
  const [filtered, setFiltered] = useState<MemoryEntry[]>([]);
  const [search, setSearch] = useState("");
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const [mems, setts] = await Promise.all([loadMemories(), loadSettings()]);
    setMemories(mems);
    setFiltered(mems);
    setSettings(setts);
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!search.trim()) {
      setFiltered(memories);
    } else {
      const q = search.toLowerCase();
      setFiltered(memories.filter((m) => m.content.toLowerCase().includes(q)));
    }
  }, [search, memories]);

  const handleDelete = useCallback((id: string) => {
    Alert.alert("Delete Memory", "Remove this memory from FoxBreath?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteMemory(id);
          load();
        },
      },
    ]);
  }, [load]);

  const handleClearAll = useCallback(() => {
    Alert.alert(
      "Clear All Memories",
      "This will erase all stored memories. FoxBreath won't remember past context. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            await clearMemories();
            load();
          },
        },
      ]
    );
  }, [load]);

  const handleDepthChange = useCallback(
    async (delta: number) => {
      const newDepth = Math.min(10, Math.max(1, settings.memoryDepth + delta));
      const updated = { ...settings, memoryDepth: newDepth };
      setSettings(updated);
      await saveSettings(updated);
    },
    [settings]
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return (
    <ScreenContainer containerClassName="bg-foxDark" className="bg-foxDark">
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Memory</Text>
        <TouchableOpacity style={styles.clearBtn} onPress={handleClearAll}>
          <IconSymbol name="trash.fill" size={16} color="#EF4444" />
          <Text style={styles.clearBtnText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Memory Depth Control */}
      <View style={styles.depthCard}>
        <View style={styles.depthLeft}>
          <IconSymbol name="brain.head.profile" size={20} color="#F5A623" />
          <View>
            <Text style={styles.depthLabel}>Memory Depth</Text>
            <Text style={styles.depthSub}>Context windows retained</Text>
          </View>
        </View>
        <View style={styles.depthControls}>
          <TouchableOpacity style={styles.depthBtn} onPress={() => handleDepthChange(-1)}>
            <IconSymbol name="minus" size={18} color="#ECEDEE" />
          </TouchableOpacity>
          <Text style={styles.depthValue}>{settings.memoryDepth}</Text>
          <TouchableOpacity style={styles.depthBtn} onPress={() => handleDepthChange(1)}>
            <IconSymbol name="plus" size={18} color="#ECEDEE" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <IconSymbol name="magnifyingglass" size={16} color="#555" />
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Search memories..."
          placeholderTextColor="#555"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <IconSymbol name="xmark.circle.fill" size={16} color="#555" />
          </TouchableOpacity>
        )}
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <Text style={styles.statsText}>
          {filtered.length} {filtered.length === 1 ? "memory" : "memories"}
          {search ? ` matching "${search}"` : " stored"}
        </Text>
        <View style={styles.privacyBadge}>
          <IconSymbol name="lock.shield.fill" size={12} color="#4ADE80" />
          <Text style={styles.privacyText}>Local only</Text>
        </View>
      </View>

      {/* Memory List */}
      {filtered.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🧠</Text>
          <Text style={styles.emptyTitle}>
            {search ? "No memories match your search" : "No memories yet"}
          </Text>
          <Text style={styles.emptyBody}>
            {search
              ? "Try a different search term"
              : "Start chatting and FoxBreath will automatically save important context here."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MemoryCard entry={item} onDelete={handleDelete} />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#E8621A"
            />
          }
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
  },
  headerTitle: {
    color: "#ECEDEE",
    fontSize: 24,
    fontWeight: "800",
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#EF4444",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  clearBtnText: {
    color: "#EF4444",
    fontSize: 13,
    fontWeight: "600",
  },
  depthCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  depthLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  depthLabel: {
    color: "#ECEDEE",
    fontSize: 15,
    fontWeight: "600",
  },
  depthSub: {
    color: "#9BA1A6",
    fontSize: 12,
    marginTop: 2,
  },
  depthControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  depthBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#2A2A2A",
    alignItems: "center",
    justifyContent: "center",
  },
  depthValue: {
    color: "#F5A623",
    fontSize: 20,
    fontWeight: "800",
    minWidth: 24,
    textAlign: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  searchInput: {
    flex: 1,
    color: "#ECEDEE",
    fontSize: 15,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  statsText: {
    color: "#9BA1A6",
    fontSize: 13,
  },
  privacyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  privacyText: {
    color: "#4ADE80",
    fontSize: 12,
    fontWeight: "600",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 10,
  },
  card: {
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  cardDate: {
    color: "#9BA1A6",
    fontSize: 12,
  },
  deleteBtn: {
    padding: 4,
  },
  cardContent: {
    color: "#ECEDEE",
    fontSize: 14,
    lineHeight: 21,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  tag: {
    backgroundColor: "#2A2A2A",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    color: "#9BA1A6",
    fontSize: 11,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    color: "#ECEDEE",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  emptyBody: {
    color: "#9BA1A6",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
});
