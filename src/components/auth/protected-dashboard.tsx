
"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    AuthSession,
    getCurrentUser,
    getDashboardRoute,
    UserRole,
} from "@/lib/autocare-auth";

interface ProtectedDashboardProps {
    children: ReactNode;
    role: UserRole;
}

export default function ProtectedDashboard({
    children,
    role,
}: ProtectedDashboardProps) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const user: AuthSession | null = getCurrentUser();

        if (!user) {
            router.replace("/");
            return;
        }

        if (user.role !== role) {
            router.replace(getDashboardRoute(user.role));
            return;
        }

        setAuthorized(true);
    }, [role, router]);

    if (!authorized) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#090d16]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-amber-500/20 border-t-amber-500" />
                    <p className="mt-4 text-sm font-medium text-slate-500">
                        Verifying your access...
                    </p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
