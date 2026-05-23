const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:4000/api";
const TOKEN_KEY = "gogoal_session";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getGoogleAuthUrl() {
  return `${API_BASE}/auth/google`;
}

async function request(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || data.message || "Request failed");
  }
  return data;
}

export function loadDashboard() {
  return request("/dashboard");
}

export async function loginDemo() {
  const data = await request("/auth/demo", { method: "POST" });
  setToken(data.token);
  return data;
}

export async function loginWithEmail(email, password) {
  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data;
}

export async function registerWithEmail(name, email, password) {
  const data = await request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
  setToken(data.token);
  return data;
}

export function updateTaskStatus(id, status) {
  return request(`/dashboard/tasks/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function createTask(payload) {
  return request("/dashboard/tasks", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateTask(id, payload) {
  return request(`/dashboard/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteTask(id) {
  return request(`/dashboard/tasks/${id}`, { method: "DELETE" });
}

export function rescheduleTask(id, payload) {
  return request(`/dashboard/tasks/${id}/reschedule`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createMilestone(payload) {
  return request("/dashboard/milestones", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateMilestone(id, payload) {
  return request(`/dashboard/milestones/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function createCategory(payload) {
  return request("/dashboard/categories", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function trackAdClick(id) {
  return request(`/dashboard/ads/${id}/click`, { method: "POST" });
}
