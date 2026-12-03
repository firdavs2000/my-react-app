import type { AuthUser } from "./types";

const AUTH_STORAGE_KEY = 'taskflow_auth_user';

export function getAuthSession(): AuthUser | null {
    try {
        const raw = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw) as AuthUser;
    } catch {
        return null;
    }
}
export function setAuthSession(user: AuthUser): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}
export function clearAuthSession(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
}     