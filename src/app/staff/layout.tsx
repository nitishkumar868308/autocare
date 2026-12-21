
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function StaffLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-[#0c0c0c] text-white">
                    Loading dashboard...
                </div>
            }
        >
            <DashboardShell role="staff">
                {children}
            </DashboardShell>
        </Suspense>
    );
}
