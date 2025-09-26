
// lib/auth-storage.ts
export const STORAGE_TOKEN_KEY = "fm.auth.token";
export const STORAGE_USER_KEY  = "fm.auth.user";

export function setStoredAuth(token: string | null, user: any | null) {
  if (typeof window === "undefined") return;
  try {
    if (token) localStorage.setItem(STORAGE_TOKEN_KEY, token);
    else localStorage.removeItem(STORAGE_TOKEN_KEY);

    if (user) localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_USER_KEY);
  } catch {}
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try { return localStorage.getItem(STORAGE_TOKEN_KEY); } catch { return null; }
}

export function getStoredUser<T = any>(): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_USER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}
