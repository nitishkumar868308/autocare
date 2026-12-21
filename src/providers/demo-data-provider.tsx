"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type {
    DemoDatabase,
    DemoDataContextType,
    DemoSession,
    BaseRecord,
} from "@/types";

import {
    INITIAL_DEMO_DATA,
    DEMO_ACCOUNTS,
    STORAGE_KEYS,
} from "@/lib/demo-data";

import {
    getDemoDatabase,
    getDemoSession,
    saveDemoDatabase,
    saveDemoSession,
} from "@/lib/storage";

const DemoDataContext =
    createContext<DemoDataContextType | null>(null);

export function DemoDataProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [data, setData] = useState<DemoDatabase>(
        INITIAL_DEMO_DATA
    );

    const [session, setSession] =
        useState<DemoSession | null>(null);

    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const database = getDemoDatabase();
        const savedSession = getDemoSession();

        setData(database);
        setSession(savedSession);
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (!isReady) return;

        saveDemoDatabase(data);
    }, [data, isReady]);

    useEffect(() => {
        if (!isReady) return;

        saveDemoSession(session);
    }, [session, isReady]);

    const loginDemo = useCallback((userId: string) => {
        const account = DEMO_ACCOUNTS.find(
            (user) => user.userId === userId
        );

        if (!account) return false;

        setSession(account);
        return true;
    }, []);

    const logoutDemo = useCallback(() => {
        setSession(null);
    }, []);

    const addRecord = useCallback(
        (collection: keyof DemoDatabase, record: BaseRecord) => {
            setData((previous) => ({
                ...previous,
                [collection]: [
                    ...previous[collection],
                    record,
                ],
            }));
        },
        []
    );

    const updateRecord = useCallback(
        (
            collection: keyof DemoDatabase,
            id: string,
            updates: Partial<BaseRecord>
        ) => {
            setData((previous) => ({
                ...previous,
                [collection]: previous[collection].map((record) =>
                    record.id === id
                        ? { ...record, ...updates }
                        : record
                ),
            }));
        },
        []
    );

    const deleteRecord = useCallback(
        (collection: keyof DemoDatabase, id: string) => {
            setData((previous) => ({
                ...previous,
                [collection]: previous[collection].filter(
                    (record) => record.id !== id
                ),
            }));
        },
        []
    );

    const resetDemoData = useCallback(() => {
        setData(INITIAL_DEMO_DATA);
        setSession(null);

        localStorage.removeItem(STORAGE_KEYS.DATABASE);
        localStorage.removeItem(STORAGE_KEYS.SESSION);
        localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
    }, []);

    return (
        <DemoDataContext.Provider
            value={{
                data,
                session,
                isReady,
                loginDemo,
                logoutDemo,
                addRecord,
                updateRecord,
                deleteRecord,
                resetDemoData,
            }}
        >
            {children}
        </DemoDataContext.Provider>
    );
}

export function useDemoData() {
    const context = useContext(DemoDataContext);

    if (!context) {
        throw new Error(
            "useDemoData must be used inside DemoDataProvider"
        );
    }

    return context;
}