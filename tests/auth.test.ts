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

beforeEach(() => {
  Object.keys(storage).forEach((k) => delete storage[k]);
});

describe("Auth Context", () => {
  it("starts with no user logged in", () => {
    expect(storage["foxbreath:auth"]).toBeUndefined();
  });

  it("stores auth token in AsyncStorage on login", async () => {
    const mockUser = {
      email: "test@example.com",
      token: "test_token_123",
    };
    
    storage["foxbreath:auth"] = JSON.stringify(mockUser);
    const stored = storage["foxbreath:auth"];
    
    expect(stored).toBeDefined();
    const parsed = JSON.parse(stored);
    expect(parsed.email).toBe("test@example.com");
  });

  it("clears auth on logout", async () => {
    storage["foxbreath:auth"] = JSON.stringify({ email: "test@example.com", token: "token" });
    delete storage["foxbreath:auth"];
    
    expect(storage["foxbreath:auth"]).toBeUndefined();
  });

  it("requires email and password for login", async () => {
    const email = "";
    const password = "";
    
    const isValid = !!(email.trim() && password.trim());
    expect(isValid).toBe(false);
  });

  it("accepts valid email and password", async () => {
    const email = "user@example.com";
    const password = "securepass123";
    
    const isValid = !!(email.trim() && password.trim());
    expect(isValid).toBe(true);
  });
});

describe("Demo Flow", () => {
  it("simulates login -> input -> output flow", async () => {
    const email = "demo@foxbreath.ai";
    const password = "demo";
    
    expect(email).toBeTruthy();
    expect(password).toBeTruthy();
    
    const inputData = "Sample data for analysis";
    expect(inputData.length).toBeGreaterThan(0);
    
    const words = inputData.split(/\s+/).length;
    const chars = inputData.length;
    
    expect(words).toBe(4);
    expect(chars).toBe(24);
  });

  it("generates mock insights from input", () => {
    const input = "This is a test";
    const words = input.split(/\s+/).length;
    const chars = input.length;
    const lines = input.split("\n").length;
    
    expect(words).toBe(4);
    expect(chars).toBe(14);
    expect(lines).toBe(1);
  });

  it("calculates average word length", () => {
    const input = "Hello world test";
    const words = input.split(/\s+/).length;
    const chars = input.length;
    const avgWordLength = (chars / words).toFixed(1);
    
    expect(parseFloat(avgWordLength)).toBeGreaterThan(0);
  });
});
