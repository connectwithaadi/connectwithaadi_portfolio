const BASE = import.meta.env.VITE_API_URL || "/api";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  getProfile: () => fetch(`${BASE}/profile`).then(handle),
  getProjects: (category) =>
    fetch(`${BASE}/projects${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`).then(
      handle
    ),
  getCategories: () => fetch(`${BASE}/categories`).then(handle),
  sendContact: (payload) =>
    fetch(`${BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(handle),
  resumeUrl: () => `${BASE}/resume`,
};
