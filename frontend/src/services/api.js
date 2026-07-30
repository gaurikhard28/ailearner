// The frontend can use this adapter as soon as the backend is running.
// Configure VITE_API_BASE_URL=http://localhost:8000/api in .env.local.
const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, options);
  if (!response.ok) throw new Error((await response.text()) || "API request failed");
  return response.headers.get("content-type")?.includes("application/json") ? response.json() : response.text();
}

export const api = {
  health: () => request("/health"),
  dashboard: () => request("/dashboard"),
  suggestions: () => request("/suggestions"),
  documents: () => request("/documents"),
  upload: (file) => { const form = new FormData(); form.append("file", file); return request("/documents/upload", { method: "POST", body: form }); },
  ask: (question, document_id) => request("/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, document_id }) }),
  train: (payload = {}) => request("/training/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  report: () => request("/reports/latest"),
};
