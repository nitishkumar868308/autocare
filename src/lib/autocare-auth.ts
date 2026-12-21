
export type UserRole = "customer" | "staff" | "admin";

export interface AutoCareUser {
    id: string;
    name: string;
    email: string;
    phone?: string;
    password: string;
    role: UserRole;
}

export interface AuthSession {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

const USERS_KEY = "autocare_demo_users";
const SESSION_KEY = "autocare_demo_session";

const demoAccounts: AutoCareUser[] = [
    {
        id: "demo-admin",
        name: "AutoCare Administrator",
        email: "admin@autocare.demo",
        password: "Admin@123",
        role: "admin",
    },
    {
        id: "demo-staff",
        name: "Alex Morgan",
        email: "staff@autocare.demo",
        password: "Staff@123",
        role: "staff",
    },
    {
        id: "demo-customer",
        name: "John Carter",
        email: "customer@autocare.demo",
        password: "Customer@123",
        role: "customer",
        phone: "+1 555 010 2040",
    },
];

export const AUTH_CHANGE_EVENT = "autocare-auth-change";

function notifyAuthChange() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    }
}

function getUsers(): AutoCareUser[] {
    if (typeof window === "undefined") return [];

    try {
        const stored = localStorage.getItem(USERS_KEY);
        const users: AutoCareUser[] = stored ? JSON.parse(stored) : [];

        const merged = [...users];

        demoAccounts.forEach((demo) => {
            const index = merged.findIndex(
                (user) => user.email.toLowerCase() === demo.email.toLowerCase()
            );

            if (index === -1) {
                merged.push(demo);
            } else {
                // Keep the seeded demo credentials consistent.
                merged[index] = {
                    ...merged[index],
                    ...demo,
                };
            }
        });

        localStorage.setItem(USERS_KEY, JSON.stringify(merged));
        return merged;
    } catch {
        localStorage.setItem(USERS_KEY, JSON.stringify(demoAccounts));
        return [...demoAccounts];
    }
}

function saveUsers(users: AutoCareUser[]) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function createSession(user: AutoCareUser): AuthSession {
    const session: AuthSession = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    notifyAuthChange();

    return session;
}

export function loginUser(email: string, password: string): AuthSession {
    const users = getUsers();

    const user = users.find(
        (item) =>
            item.email.toLowerCase() === email.trim().toLowerCase() &&
            item.password === password
    );

    if (!user) {
        throw new Error("Invalid email or password. Please try again.");
    }

    return createSession(user);
}

export function registerCustomer(data: {
    name: string;
    email: string;
    phone: string;
    password: string;
}): AuthSession {
    const users = getUsers();

    const name = data.name.trim();
    const email = data.email.trim().toLowerCase();
    const phone = data.phone.trim();

    if (!name || !email || !phone || !data.password) {
        throw new Error("Please fill in all required fields.");
    }

    if (data.password.length < 6) {
        throw new Error("Password must contain at least 6 characters.");
    }

    if (users.some((user) => user.email.toLowerCase() === email)) {
        throw new Error("An account with this email already exists.");
    }

    const newUser: AutoCareUser = {
        id: `customer-${Date.now()}`,
        name,
        email,
        phone,
        password: data.password,
        role: "customer",
    };

    saveUsers([...users, newUser]);

    return createSession(newUser);
}

export function getCurrentUser(): AuthSession | null {
    if (typeof window === "undefined") return null;

    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;

        const session = JSON.parse(raw) as AuthSession;

        if (
            !session.id ||
            !session.email ||
            !["customer", "staff", "admin"].includes(session.role)
        ) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }

        return session;
    } catch {
        localStorage.removeItem(SESSION_KEY);
        return null;
    }
}

export function logoutUser() {
    if (typeof window === "undefined") return;

    localStorage.removeItem(SESSION_KEY);
    notifyAuthChange();
}

export function getDashboardRoute(role: UserRole): string {
    if (role === "admin") return "/admin";
    if (role === "staff") return "/staff";
    return "/client";
}
