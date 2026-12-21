export type UserRole = "admin" | "staff" | "client";

export type BaseRecord = {
    id: string;
    [key: string]: string | number | boolean | null | undefined;
};

export type DemoSession = {
    userId: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
};

export type DemoDatabase = {
    customers: BaseRecord[];
    staff: BaseRecord[];
    vehicles: BaseRecord[];
    services: BaseRecord[];
    bookings: BaseRecord[];
    jobCards: BaseRecord[];
    inventory: BaseRecord[];
    invoices: BaseRecord[];
    notifications: BaseRecord[];
    quotations: BaseRecord[];
    suppliers: BaseRecord[];
    testimonials: BaseRecord[];
    gallery: BaseRecord[];
    faqs: BaseRecord[];
};

export type ThemeMode = "dark" | "light";

export type DemoDataContextType = {
    data: DemoDatabase;
    session: DemoSession | null;
    isReady: boolean;

    loginDemo: (userId: string) => boolean;
    logoutDemo: () => void;

    addRecord: (
        collection: keyof DemoDatabase,
        record: BaseRecord
    ) => void;

    updateRecord: (
        collection: keyof DemoDatabase,
        id: string,
        updates: Partial<BaseRecord>
    ) => void;

    deleteRecord: (
        collection: keyof DemoDatabase,
        id: string
    ) => void;

    resetDemoData: () => void;
};