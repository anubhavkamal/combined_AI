import { useCallback } from "react";

export type ProviderId = "openai" | "gemini" | "deepseek";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  providerId: ProviderId;
};

type SendMessageArgs = {
  providerId: ProviderId;
  model: string;
  history: ChatMessage[];
  hasApiKey?: boolean; // if false, we mock locally
};

type BackendResponse = {
  message: string;
};

const DEFAULT_ENDPOINT = "/api/chat"; 
// Adjust if your backend uses different routes (e.g., `/api/chat/:provider`).

// Simple delay to simulate network/mock time
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export function useChatApi() {
  const sendMessage = useCallback(async ({ providerId, model, history, hasApiKey = true }: SendMessageArgs) => {
    // Mock when API key is missing for a provider
    if (!hasApiKey) {
      await delay(800);
      return {
        id: crypto.randomUUID(),
        role: "assistant" as const,
        providerId,
        content: `This is a mock response from ${providerId}. The API key was not provided.`,
      };
    }

    // Build payload for backend
    // Important: For Gemini use model "gemini-2.5-flash-preview-05-20" and keep apiKey as empty string "" so your environment/back-end can inject it.
    const payload: any = {
      provider: providerId,
      model,
      messages: history.map((m) => ({ role: m.role, content: m.content })),
    };

    if (providerId === "gemini") {
      payload.apiKey = ""; // do not put actual key; environment/server will inject
    }

    try {
      const res = await fetch(DEFAULT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // If backend signals missing key, we can fall back to mock
      if (res.status === 401 || res.status === 403) {
        await delay(600);
        return {
          id: crypto.randomUUID(),
          role: "assistant" as const,
          providerId,
          content: `This is a mock response from ${providerId}. The API key was not provided.`,
        };
      }

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `HTTP ${res.status}`);
      }

      const data: BackendResponse = await res.json();
      return {
        id: crypto.randomUUID(),
        role: "assistant" as const,
        providerId,
        content: data.message,
      };
    } catch (err) {
      // Network or parsing error
      throw err;
    }
  }, []);

  return { sendMessage };
}