import axios from 'axios';

// Set VITE_API_URL (e.g. http://localhost:8080/api) to use the Spring Boot backend. Leave it empty to use the built-in mock data.
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const USE_API = Boolean(API_URL);
const origin = API_URL.replace(/\/api$/, '');

/** Uploaded images are served by the backend, so they need the API origin in front. */
export const assetUrl = (path) => (path && path.startsWith('/uploads/') ? origin + path : path);

const KEY = 'vaigai-admin-token';
export const tokenStore = {
  get: () => { try { return sessionStorage.getItem(KEY); } catch { return null; } },
  set: (t) => { try { sessionStorage.setItem(KEY, t); } catch { /* storage unavailable */ } },
  clear: () => { try { sessionStorage.removeItem(KEY); } catch { /* storage unavailable */ } },
};

const api = axios.create({ baseURL: API_URL || undefined, timeout: 10000 });

api.interceptors.request.use((cfg) => {
  const token = tokenStore.get();
  if (token && cfg.url?.startsWith('/admin')) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use((r) => r, (err) => {
  if (err.response?.status === 401 && err.config?.url?.startsWith('/admin')) {
    tokenStore.clear();
    window.dispatchEvent(new Event('admin-logout'));
  }
  return Promise.reject(err);
});

export const errorMessage = (err) => {
  const data = err?.response?.data;
  if (data?.errors) return Object.values(data.errors).join(' · ');
  if (data?.message) return data.message;
  return err?.request && !err?.response ? 'Cannot reach the server. Check your connection.' : 'Something went wrong. Please try again.';
};

export default api;
