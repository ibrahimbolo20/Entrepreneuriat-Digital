/// <reference types="vite/client" />

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getToken = (): string | null => localStorage.getItem('ed_token');
export const setToken = (t: string) => localStorage.setItem('ed_token', t);
export const removeToken = () => localStorage.removeItem('ed_token');

async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur serveur.');
  return data;
}

// ── Upload d'images ──────────────────────────────────────────────────────────
export const uploadImage = async (file: File): Promise<{ success: boolean; url: string; filename: string }> => {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    body: formData,
    // Pas de Content-Type ici, le navigateur le gère automatiquement avec FormData
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Erreur lors de l'upload");
  
  return data;
};

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (name: string, email: string, password: string) =>
    apiFetch('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  login: (email: string, password: string) =>
    apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: () => apiFetch('/auth/me'),
  updateProfile: (data: object) =>
    apiFetch('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  updatePassword: (currentPassword: string, newPassword: string) =>
    apiFetch('/auth/password', { method: 'PUT', body: JSON.stringify({ currentPassword, newPassword }) }),
};

// ── Projets ───────────────────────────────────────────────────────────────────
export const projectsAPI = {
  getAll: (params?: Record<string, string>) => {
    const q = params ? '?' + new URLSearchParams(params).toString() : '';
    return apiFetch(`/projects${q}`);
  },
  getOne: (id: string) => apiFetch(`/projects/${id}`),
  create: (data: object) =>
    apiFetch('/projects', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string | number, data: object) =>
    apiFetch(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string | number) =>
    apiFetch(`/projects/${id}`, { method: 'DELETE' }),
};

// ── Financements ──────────────────────────────────────────────────────────────
export const fundingAPI = {
  getAll: (params?: Record<string, string>) => {
    const q = params ? '?' + new URLSearchParams(params).toString() : '';
    return apiFetch(`/funding${q}`);
  },
  create: (data: object) =>
    apiFetch('/funding', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string | number, data: object) =>
    apiFetch(`/funding/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string | number) =>
    apiFetch(`/funding/${id}`, { method: 'DELETE' }),
};

// ── Formations ────────────────────────────────────────────────────────────────
export const formationsAPI = {
  getAll: (params?: Record<string, string>) => {
    const q = params ? '?' + new URLSearchParams(params).toString() : '';
    return apiFetch(`/formations${q}`);
  },
  getOne: (id: string) => apiFetch(`/formations/${id}`),
  create: (data: object) =>
    apiFetch('/formations', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string | number, data: object) =>
    apiFetch(`/formations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string | number) =>
    apiFetch(`/formations/${id}`, { method: 'DELETE' }),
};