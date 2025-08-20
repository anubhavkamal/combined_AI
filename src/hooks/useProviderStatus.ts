import { useEffect, useState } from "react";

type Status = { openai: boolean; gemini: boolean; deepseek: boolean };

export function useProviderStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    // Backend should return boolean flags indicating whether each provider is configured
    // Example response: { openai: true, gemini: true, deepseek: false }
    fetch("/api/provider-status")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setStatus(d))
      .catch(() => setStatus({ openai: true, gemini: true, deepseek: false }));
  }, []);
  return status;
}