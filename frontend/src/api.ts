import type { Experience, Profile, Project, Skill } from "./types";

// Relative base — the Vite dev server proxies /api to the backend, and in
// production nginx does the same. Override with VITE_API_URL if needed.
const BASE = import.meta.env.VITE_API_URL ?? "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  getProfile: () => request<Profile>("/profile"),
  getSkills: () => request<Skill[]>("/skills"),
  getProjects: () => request<Project[]>("/projects"),
  getExperiences: () => request<Experience[]>("/experiences"),
  sendContact: (payload: { name: string; email: string; message: string }) =>
    request<{ received: boolean; id: number }>("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
