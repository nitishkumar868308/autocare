
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    Activity, ArrowUpRight, Bell, CalendarDays, Car,
    CheckCircle2, ChevronDown, ClipboardList, CreditCard,
    FileText, Gauge, LayoutDashboard, LogOut, Menu,
    Settings, ShieldCheck, Users, Wrench, X, UserRound,
    BriefcaseBusiness, Clock3, BarChart3, Package,
} from "lucide-react";
import { getCurrentUser, logoutUser } from "@/lib/autocare-auth";

type Role = "admin" | "staff" | "customer";

const navigation = {
    admin: [
        { label: "Overview", href: "/admin", icon: LayoutDashboard },
        { label: "Appointments", href: "/admin/appointments", icon: CalendarDays },
        { label: "Customers", href: "/admin/customers", icon: Users },
        { label: "Vehicles", href: "/admin/vehicles", icon: Car },
        { label: "Services & Pricing", href: "/admin/services", icon: Wrench },
        { label: "Staff Management", href: "/admin/staff", icon: BriefcaseBusiness },
        { label: "Job Management", href: "/admin/jobs", icon: ClipboardList },
        { label: "Invoices & Payments", href: "/admin/invoices", icon: CreditCard },
        { label: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
        { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
    staff: [
        { label: "Overview", href: "/staff", icon: LayoutDashboard },
        { label: "Assigned Jobs", href: "/staff/jobs", icon: ClipboardList },
        { label: "Appointments", href: "/staff/appointments", icon: CalendarDays },
        { label: "Vehicle Records", href: "/staff/vehicles", icon: Car },
        { label: "Customers", href: "/staff/customers", icon: Users },
        { label: "My Tasks", href: "/staff/tasks", icon: CheckCircle2 },
        { label: "Attendance", href: "/staff/attendance", icon: Clock3 },
        { label: "My Profile", href: "/staff/profile", icon: UserRound },
    ],
    customer: [
        { label: "Overview", href: "/client", icon: LayoutDashboard },
        { label: "My Vehicles", href: "/client/vehicles", icon: Car },
        { label: "Book a Service", href: "/client/book-service", icon: Wrench },
        { label: "My Appointments", href: "/client/appointments", icon: CalendarDays },
        { label: "Service History", href: "/client/service-history", icon: ClipboardList },
        { label: "Invoices & Payments", href: "/client/invoices", icon: CreditCard },
        { label: "My Profile", href: "/client/profile", icon: UserRound },
    ],
};

const roleDetails = {
    admin: {
        title: "Administration",
        subtitle: "Management workspace",
        color: "amber",
        badge: "Administrator",
    },
    staff: {
        title: "Workshop",
        subtitle: "Staff workspace",
        color: "emerald",
        badge: "Workshop Staff",
    },
    customer: {
        title: "My AutoCare",
        subtitle: "Customer portal",
        color: "orange",
        badge: "Customer",
    },
};

export default function DashboardShell({
    role,
    children,
}: {
    role: Role;
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [ready, setReady] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const details = roleDetails[role];
    const items = navigation[role];

    useEffect(() => {
        const current = getCurrentUser();

        if (!current) {
            router.replace("/");
            return;
        }

        if (current.role !== role) {
            const destination =
                current.role === "admin" ? "/admin" :
                    current.role === "staff" ? "/staff" : "/client";

            router.replace(destination);
            return;
        }

        setUser(current);
        setReady(true);
    }, [role, router]);

    function handleLogout() {
        logoutUser();
        router.replace("/");
    }

    if (!ready) {
        return (
            <div className="min-h-screen bg-[#10110f] flex items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 rounded-full border-2 border-white/10 border-t-amber-500 animate-spin" />
                    <p className="mt-4 text-sm text-white/50">Preparing your workspace...</p>
                </div>
            </div>
        );
    }

    const activeItem = items.find(
        (item) => item.href === pathname
    ) ?? items[0];

    const accent =
        role === "staff" ? "emerald" :
            role === "customer" ? "orange" : "amber";

    const accentClasses: Record<string, string> = {
        amber: "bg-amber-500 text-black",
        emerald: "bg-emerald-500 text-black",
        orange: "bg-orange-500 text-black",
    };

    const activeClasses: Record<string, string> = {
        amber: "bg-amber-500/10 text-amber-400 border-amber-400/20",
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-400/20",
        orange: "bg-orange-500/10 text-orange-400 border-orange-400/20",
    };

    const sidebar = (
        <div className="flex h-full flex-col">
            <div className="flex h-[82px] items-center gap-3 border-b border-white/[0.07] px-6">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentClasses[accent]}`}>
                    <Gauge size={21} />
                </div>
                <div>
                    <p className="text-[17px] font-black tracking-wide text-white">AUTOCARE</p>
                    <p className="text-[10px] uppercase tracking-[2px] text-white/35">Service platform</p>
                </div>
            </div>

            <div className="px-5 pb-3 pt-7">
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-white/30">
                    {details.title}
                </p>
                <p className="mt-1 text-xs text-white/40">{details.subtitle}</p>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
                {items.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-[13px] font-medium transition-all ${active
                                    ? activeClasses[accent]
                                    : "border-transparent text-white/50 hover:bg-white/[0.05] hover:text-white"
                                }`}
                        >
                            <Icon size={17} />
                            <span className="flex-1">{item.label}</span>
                            {active && <ArrowUpRight size={14} />}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-white/[0.07] p-4">
                <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${accentClasses[accent]}`}>
                        {(user?.name || "U").slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">{user?.name}</p>
                        <p className="truncate text-[10px] text-white/40">{details.badge}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-white/45 transition hover:bg-red-500/10 hover:text-red-400"
                >
                    <LogOut size={16} /> Sign out
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#10110f] text-white">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[258px] border-r border-white/[0.07] bg-[#151613] lg:block">
                {sidebar}
            </aside>

            {mobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        aria-label="Close menu"
                        onClick={() => setMobileOpen(false)}
                        className="absolute inset-0 bg-black/70"
                    />
                    <aside className="relative h-full w-[280px] bg-[#151613]">
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="absolute right-3 top-5 z-10 rounded-lg p-2 text-white/60"
                            aria-label="Close navigation"
                        >
                            <X size={20} />
                        </button>
                        {sidebar}
                    </aside>
                </div>
            )}

            <div className="min-h-screen lg:pl-[258px]">
                <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/95 px-4 backdrop-blur-xl sm:px-7">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="rounded-xl border border-white/10 p-2 text-white/70 lg:hidden"
                            aria-label="Open menu"
                        >
                            <Menu size={19} />
                        </button>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-white">
                                {activeItem.label}
                            </p>
                            <p className="hidden text-[11px] text-white/35 sm:block">
                                AutoCare / {details.title}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <div className="hidden rounded-full border border-white/10 px-3 py-2 text-[11px] text-white/40 sm:block">
                            <Activity className="mr-2 inline" size={13} />
                            Demo workspace
                        </div>
                        <button
                            aria-label="Notifications"
                            className="relative rounded-xl border border-white/10 p-2.5 text-white/60 hover:bg-white/5"
                        >
                            <Bell size={17} />
                            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400" />
                        </button>
                        <div className="relative">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2 rounded-xl border border-white/10 p-1.5 pr-2.5 hover:bg-white/5"
                            >
                                <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${accentClasses[accent]}`}>
                                    {(user?.name || "U").slice(0, 1).toUpperCase()}
                                </div>
                                <span className="hidden max-w-[110px] truncate text-xs text-white/75 sm:block">
                                    {user?.name}
                                </span>
                                <ChevronDown size={14} className="text-white/40" />
                            </button>
                            {profileOpen && (
                                <div className="absolute right-0 top-12 w-48 rounded-xl border border-white/10 bg-[#1c1d19] p-2 shadow-2xl">
                                    <p className="truncate px-3 py-2 text-xs text-white/50">{user?.email}</p>
                                    <button
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10"
                                    >
                                        <LogOut size={15} /> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-7 lg:p-9">
                    {children}
                </main>
            </div>
        </div>
    );
}
