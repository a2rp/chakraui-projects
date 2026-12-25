import { initialIssues, projects } from "../data/demoData";

const STORAGE_KEY = "taskflow-demo-v1";

export function createInitialState() {
    return { projects, issues: initialIssues };
}

export function loadState() {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return createInitialState();
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.projects) || !Array.isArray(parsed.issues)) return createInitialState();
        return { projects: parsed.projects, issues: parsed.issues };
    } catch {
        return createInitialState();
    }
}

export function saveState(state) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    } catch {
        return false;
    }
}

export function clearSavedState() {
    try {
        window.localStorage.removeItem(STORAGE_KEY);
    } catch {
        // The in-memory demo can still reset if storage is blocked.
    }
}
