import AsyncStorage from "@react-native-async-storage/async-storage";

// ─── Types ───────────────────────────────────────────────────────────────────

export type Message = {
  id: string;
  role: "user" | "fox";
  content: string;
  timestamp: number;
};

export type MemoryEntry = {
  id: string;
  content: string;
  createdAt: number;
  tags: string[];
};

export type FoxOutfit = "classic" | "tactical" | "cyber" | "cozy";
export type FoxVoice = "natural" | "deep" | "soft" | "chipper";
export type FoxModel = "llama3-mini" | "llama3" | "mistral" | "phi3";

export type AppSettings = {
  outfit: FoxOutfit;
  voice: FoxVoice;
  model: FoxModel;
  memoryDepth: number; // 1–10
  autoClean: boolean;
  privacyMode: boolean;
  darkMode: boolean;
  autoBackup: boolean;
  lastBackup: number | null;
};

export const DEFAULT_SETTINGS: AppSettings = {
  outfit: "classic",
  voice: "natural",
  model: "llama3-mini",
  memoryDepth: 5,
  autoClean: false,
  privacyMode: true,
  darkMode: true,
  autoBackup: false,
  lastBackup: null,
};

// ─── Storage Keys ─────────────────────────────────────────────────────────────

const KEYS = {
  MESSAGES: "foxbreath:messages",
  MEMORIES: "foxbreath:memories",
  SETTINGS: "foxbreath:settings",
  ONBOARDED: "foxbreath:onboarded",
};

// ─── Messages ─────────────────────────────────────────────────────────────────

export async function loadMessages(): Promise<Message[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.MESSAGES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveMessages(messages: Message[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
}

export async function clearMessages(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.MESSAGES);
}

// ─── Memories ─────────────────────────────────────────────────────────────────

export async function loadMemories(): Promise<MemoryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.MEMORIES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveMemories(memories: MemoryEntry[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.MEMORIES, JSON.stringify(memories));
}

export async function addMemory(content: string, tags: string[] = []): Promise<MemoryEntry> {
  const memories = await loadMemories();
  const entry: MemoryEntry = {
    id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    content,
    createdAt: Date.now(),
    tags,
  };
  memories.unshift(entry);
  await saveMemories(memories);
  return entry;
}

export async function deleteMemory(id: string): Promise<void> {
  const memories = await loadMemories();
  await saveMemories(memories.filter((m) => m.id !== id));
}

export async function clearMemories(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.MEMORIES);
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

// ─── Onboarding ───────────────────────────────────────────────────────────────

export async function hasOnboarded(): Promise<boolean> {
  const val = await AsyncStorage.getItem(KEYS.ONBOARDED);
  return val === "true";
}

export async function setOnboarded(): Promise<void> {
  await AsyncStorage.setItem(KEYS.ONBOARDED, "true");
}

// ─── Export ───────────────────────────────────────────────────────────────────

export async function exportChatAsJSON(): Promise<string> {
  const messages = await loadMessages();
  const memories = await loadMemories();
  const settings = await loadSettings();
  const exportData = {
    exportedAt: new Date().toISOString(),
    app: "FoxBreath AI",
    version: "1.0.0",
    license: "MIT",
    messages,
    memories,
    settings: { ...settings, model: settings.model },
  };
  return JSON.stringify(exportData, null, 2);
}

// ─── AI Response Simulation ───────────────────────────────────────────────────

const FOX_RESPONSES = [
  "I've stored that in my memory — your privacy stays local, always. 🦊",
  "Running on llama3-mini right here on your device. No cloud, no logs, just us.",
  "Interesting! Let me think about that... *purrs softly* Here's what I know:",
  "Your data never leaves your device. That's the FoxBreath promise.",
  "I remember everything you've told me — it's all stored locally and securely.",
  "As a privacy-first companion, I keep all our conversations right here with you.",
  "No tokens, no tracking, no nonsense. Just honest AI at $5 flat.",
  "*tail wag* Great question! Here's my take on that:",
  "I'm processing that locally with llama3-mini. Fast, private, yours.",
  "Memory depth is set to 5 — I'll remember the last 5 context windows of our chat.",
];

export function getSimulatedResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("money")) {
    return "FoxBreath AI is $5/month flat — or completely free with the open-source version. No tokens, no upsells, no surprises. Just honest AI. 🦊";
  }
  if (lower.includes("privacy") || lower.includes("data") || lower.includes("track")) {
    return "Your privacy is sacred here. Every conversation stays on your device. No cloud logs, no telemetry, no ads. I'm MIT-licensed and fully open-source — you can verify every line of code. 🔒";
  }
  if (lower.includes("memory") || lower.includes("remember")) {
    return "I remember everything within your memory depth setting. You can view, edit, or delete any memory in the Memory tab. It's all stored locally in AsyncStorage — never leaves your device.";
  }
  if (lower.includes("model") || lower.includes("llama") || lower.includes("ollama")) {
    return "I run on local Ollama models — llama3-mini by default for speed, or llama3/mistral for deeper reasoning. All processing happens on your hardware. Zero API calls, zero costs per query.";
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "*purrs warmly* Hey there! I'm FoxBreath, your privacy-first AI companion. I run locally, remember everything, and cost just $5/month if you want unlimited runs. What's on your mind? 🦊";
  }
  if (lower.includes("help") || lower.includes("what can you")) {
    return "I can chat, remember context, answer questions, help you think through problems, and keep all of it 100% private on your device. Check the Dashboard to customize my voice, outfit, and memory depth. What would you like to explore?";
  }
  const idx = Math.floor(Math.random() * FOX_RESPONSES.length);
  return FOX_RESPONSES[idx];
}
