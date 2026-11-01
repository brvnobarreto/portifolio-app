import type { Experience, Profile, Project, Skill } from "./types";

const BASE = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: {
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(
        res.status < 500 && typeof body.error === "string"
          ? body.error
          : "O contato está indisponível no momento. Tente novamente ou use o e-mail.",
      );
    }
    return (await res.json()) as T;
  } catch (error) {
    if (controller.signal.aborted)
      throw new Error(
        "O envio demorou mais que o esperado. Tente novamente ou use o e-mail.",
      );
    if (error instanceof TypeError)
      throw new Error(
        "Não foi possível conectar. Confira sua conexão ou use o e-mail.",
      );
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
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
