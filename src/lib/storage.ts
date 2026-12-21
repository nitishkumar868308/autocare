import { STORAGE_KEYS, INITIAL_DEMO_DATA } from "./demo-data";
import type { DemoDatabase, DemoSession } from "@/types";

export function getDemoDatabase(): DemoDatabase {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.DATABASE);

        if (stored) {
            return JSON.parse(stored) as DemoDatabase;
        }
    } catch (error) {
        console.error("Unable to load demo database:", error);
    }

    return INITIAL_DEMO_DATA;
}

export function saveDemoDatabase(data: DemoDatabase) {
    localStorage.setItem(
        STORAGE_KEYS.DATABASE,
        JSON.stringify(data)
    );
}

export function getDemoSession(): DemoSession | null {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.SESSION);

        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
}

export function saveDemoSession(session: DemoSession | null) {
    if (session) {
        localStorage.setItem(
            STORAGE_KEYS.SESSION,
            JSON.stringify(session)
        );
    } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
}