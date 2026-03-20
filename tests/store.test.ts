import { describe, it, expect, beforeEach, vi } from "vitest";

// Mock AsyncStorage
const storage: Record<string, string> = {};
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(async (key: string) => storage[key] ?? null),
    setItem: vi.fn(async (key: string, value: string) => { storage[key] = value; }),
    removeItem: vi.fn(async (key: string) => { delete storage[key]; }),
    clear: vi.fn(async () => { Object.keys(storage).forEach((k) => delete storage[k]); }),
  },
}));

import {
  loadMessages,
  saveMessages,
  clearMessages,
  loadMemories,
  saveMemories,
  addMemory,
  deleteMemory,
  clearMemories,
  loadSettings,
  saveSettings,
  hasOnboarded,
  setOnboarded,
  exportChatAsJSON,
  getSimulatedResponse,
  DEFAULT_SETTINGS,
  type Message,
  type MemoryEntry,
} from "../lib/store";

beforeEach(() => {
  Object.keys(storage).forEach((k) => delete storage[k]);
});

describe("Messages", () => {
  it("loads empty array when no messages stored", async () => {
    const msgs = await loadMessages();
    expect(msgs).toEqual([]);
  });

  it("saves and loads messages", async () => {
    const messages: Message[] = [
      { id: "1", role: "user", content: "Hello fox", timestamp: 1000 },
      { id: "2", role: "fox", content: "Hey there!", timestamp: 1001 },
    ];
    await saveMessages(messages);
    const loaded = await loadMessages();
    expect(loaded).toHaveLength(2);
    expect(loaded[0].content).toBe("Hello fox");
    expect(loaded[1].role).toBe("fox");
  });

  it("clears messages", async () => {
    const messages: Message[] = [{ id: "1", role: "user", content: "Test", timestamp: 1000 }];
    await saveMessages(messages);
    await clearMessages();
    const loaded = await loadMessages();
    expect(loaded).toEqual([]);
  });
});

describe("Memories", () => {
  it("loads empty array when no memories stored", async () => {
    const mems = await loadMemories();
    expect(mems).toEqual([]);
  });

  it("adds a memory entry", async () => {
    const entry = await addMemory("User likes privacy", ["chat", "preference"]);
    expect(entry.content).toBe("User likes privacy");
    expect(entry.tags).toContain("chat");
    expect(entry.id).toMatch(/^mem_/);
  });

  it("adds multiple memories and returns them in reverse order", async () => {
    await addMemory("First memory", []);
    await addMemory("Second memory", []);
    const mems = await loadMemories();
    expect(mems).toHaveLength(2);
    expect(mems[0].content).toBe("Second memory"); // newest first
  });

  it("deletes a specific memory by id", async () => {
    const entry = await addMemory("To be deleted", []);
    await addMemory("Keep this one", []);
    await deleteMemory(entry.id);
    const mems = await loadMemories();
    expect(mems).toHaveLength(1);
    expect(mems[0].content).toBe("Keep this one");
  });

  it("clears all memories", async () => {
    await addMemory("Memory 1", []);
    await addMemory("Memory 2", []);
    await clearMemories();
    const mems = await loadMemories();
    expect(mems).toEqual([]);
  });
});

describe("Settings", () => {
  it("returns default settings when none stored", async () => {
    const setts = await loadSettings();
    expect(setts).toEqual(DEFAULT_SETTINGS);
  });

  it("saves and loads custom settings", async () => {
    const custom = { ...DEFAULT_SETTINGS, memoryDepth: 8, outfit: "tactical" as const };
    await saveSettings(custom);
    const loaded = await loadSettings();
    expect(loaded.memoryDepth).toBe(8);
    expect(loaded.outfit).toBe("tactical");
  });

  it("merges partial settings with defaults on load", async () => {
    // Simulate partial saved settings (e.g., from older version)
    storage["foxbreath:settings"] = JSON.stringify({ memoryDepth: 3 });
    const loaded = await loadSettings();
    expect(loaded.memoryDepth).toBe(3);
    expect(loaded.outfit).toBe(DEFAULT_SETTINGS.outfit); // defaults preserved
  });
});

describe("Onboarding", () => {
  it("returns false when not onboarded", async () => {
    const result = await hasOnboarded();
    expect(result).toBe(false);
  });

  it("returns true after setOnboarded", async () => {
    await setOnboarded();
    const result = await hasOnboarded();
    expect(result).toBe(true);
  });
});

describe("Export", () => {
  it("exports valid JSON with correct structure", async () => {
    const msg: Message = { id: "1", role: "user", content: "Test export", timestamp: 1000 };
    await saveMessages([msg]);
    await addMemory("Export test memory", ["test"]);

    const json = await exportChatAsJSON();
    const parsed = JSON.parse(json);

    expect(parsed.app).toBe("FoxBreath AI");
    expect(parsed.license).toBe("MIT");
    expect(parsed.messages).toHaveLength(1);
    expect(parsed.memories).toHaveLength(1);
    expect(parsed.settings).toBeDefined();
    expect(parsed.exportedAt).toBeDefined();
  });
});

describe("Simulated AI Responses", () => {
  it("returns privacy-related response for privacy questions", () => {
    const response = getSimulatedResponse("How private is this?");
    expect(response.toLowerCase()).toContain("privacy");
  });

  it("returns pricing response for cost questions", () => {
    const response = getSimulatedResponse("What does this cost?");
    expect(response.toLowerCase()).toMatch(/\$5|price|flat/);
  });

  it("returns greeting response for hello", () => {
    const response = getSimulatedResponse("Hello there!");
    expect(response).toBeTruthy();
    expect(response.length).toBeGreaterThan(10);
  });

  it("returns a non-empty response for any input", () => {
    const response = getSimulatedResponse("random question about anything");
    expect(response).toBeTruthy();
    expect(response.length).toBeGreaterThan(0);
  });
});
