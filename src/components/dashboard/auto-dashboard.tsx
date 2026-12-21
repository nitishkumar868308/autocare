
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    Bell,
    CalendarDays,
    CarFront,
    CheckCircle2,
    ClipboardList,
    Clock3,
    CreditCard,
    Gauge,
    LayoutDashboard,
    LogOut,
    Menu,
    Settings,
    ShieldCheck,
    Users,
    Wrench,
    X,
} from "lucide-react";

import {
    AuthSession,
    getCurrentUser,
    logoutUser,
    UserRole,
} from "@/lib/autocare-auth";

type DashboardRole = "admin" | "staff" | "customer";

const config = {
    admin: {
        title: "Admin Console",
        subtitle: "Manage your entire service center.",
        accent: "amber",
        greeting: "Business overview",
        nav: [
            { label: "Overview", icon: LayoutDashboard, id: "overview" },
            { label: "Appointments", icon: CalendarDays, id: "appointments" },
            { label: "Customers", icon: Users, id: "customers" },
            { label: "Services", icon: Wrench, id: "services" },
            { label: "Reports", icon: Activity, id: "reports" },
        ],
    },
    staff: {
        title: "Staff Workspace",
        subtitle: "Your daily workshop operations.",
        accent: "emerald",
        greeting: "Your work overview",
        nav: [
            { label: "Overview", icon: LayoutDashboard, id: "overview" },
            { label: "My Jobs", icon: ClipboardList, id: "jobs" },
            { label: "Appointments", icon: CalendarDays, id: "appointments" },
            { label: "Customers", icon: Users, id: "customers" },
        ],
    },
    customer: {
        title: "My AutoCare",
        subtitle: "Your vehicle care, all in one place.",
        accent: "amber",
        greeting: "Your vehicle overview",
        nav: [
            { label: "Overview", icon: LayoutDashboard, id: "overview" },
            { label: "My Vehicles", icon: CarFront, id: "vehicles" },
            { label: "Appointments", icon: CalendarDays, id: "appointments" },
            { label: "Service History", icon: ClipboardList, id: "history" },
            { label: "Payments", icon: CreditCard, id: "payments" },
        ],
    },
} as const;

const demoRecords = [
    {
        id: "AC-2041",
        customer: "Michael Anderson",
        vehicle: "Toyota Camry",
        service: "Full Service",
        date: "Today, 10:30 AM",
        status: "In Progress",
    },
    {
        id: "AC-2042",
        customer: "Sarah Johnson",
        vehicle: "Honda Civic",
        service: "Oil Change",
        date: "Today, 12:00 PM",
        status: "Confirmed",
    },
    {
        id: "AC-2043",
        customer: "David Wilson",
        vehicle: "BMW 3 Series",
        service: "Brake Inspection",
        date: "Tomorrow, 09:00 AM",
        status: "Pending",
    },
];

const stats = {
    admin: [
        { label: "Total Customers", value: "248", change: "+12.8%", icon: Users },
        { label: "Appointments", value: "36", change: "+8.2%", icon: CalendarDays },
        { label: "Active Jobs", value: "14", change: "+4.5%", icon: Wrench },
        { label: "Monthly Revenue", value: "$12,840", change: "+16.4%", icon: CreditCard },
    ],
    staff: [
        { label: "Assigned Jobs", value: "08", change: "2 new", icon: ClipboardList },
        { label: "Completed", value: "24", change: "+6 this week", icon: CheckCircle2 },
        { label: "In Progress", value: "03", change: "On schedule", icon: Wrench },
        { label: "Hours Logged", value: "32.5", change: "This week", icon: Clock3 },
    ],
    customer: [
        { label: "My Vehicles", value: "02", change: "Registered", icon: CarFront },
        { label: "Appointments", value: "03", change: "1 upcoming", icon: CalendarDays },
        { label: "Completed Services", value: "08", change: "All time", icon: CheckCircle2 },
        { label: "Pending Payments", value: "$120", change: "1 invoice", icon: CreditCard },
    ],
};

const statusStyle: Record<string, string> = {
    "In Progress": "bg-blue-500/10 text-blue-500",
    Confirmed: "bg-emerald-500/10 text-emerald-500",
    Pending: "bg-amber-500/10 text-amber-600",
    Completed: "bg-emerald-500/10 text-emerald-500",
};

export default function AutoDashboard({
    role,
}: {
    role: DashboardRole;
}) {
    const router = useRouter();
    const settings = config[role];

    const [user, setUser] = useState<AuthSession | null>(null);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [activeSection, setActiveSection] = useState("overview");

    useEffect(() => {
        setUser(getCurrentUser());
    }, []);

    const handleLogout = () => {
        logoutUser();
        router.replace("/");
    };

    const roleStats = stats[role];

    const accentClasses =
        role === "staff"
            ? {
                icon: "bg-emerald-500/10 text-emerald-500",
                active: "bg-emerald-500 text-white shadow-emerald-500/20",
                text: "text-emerald-500",
                button: "bg-emerald-500 hover:bg-emerald-600",
            }
            : {
                icon: "bg-amber-500/10 text-amber-500",
                active: "bg-amber-500 text-white shadow-amber-500/20",
                text: "text-amber-500",
                button: "bg-amber-500 hover:bg-amber-600",
            };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090d16] dark:text-white">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-white/[0.07] dark:bg-[#0d1421] lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-[78px] items-center justify-between border-b border-slate-100 px-6 dark:border-white/[0.07]">
                    <Link href="/" className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentClasses.button} text-white`}>
                            <Wrench size={21} />
                        </span>
                        <span className="text-xl font-black">
                            Auto<span className="text-amber-500">Care</span>
                        </span>
                    </Link>

                    <button
                        onClick={() => setMobileMenu(false)}
                        className="rounded-lg p-2 text-slate-500 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="px-5 pt-7">
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {settings.nav.map((item) => {
                            const Icon = item.icon;
                            const active = activeSection === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveSection(item.id);
                                        setMobileMenu(false);
                                    }}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${active
                                            ? `${accentClasses.active} shadow-lg`
                                            : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
                                        }`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto p-5">
                    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/[0.04]">
                        <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${accentClasses.icon}`}>
                            <ShieldCheck size={18} />
                        </div>
                        <p className="text-sm font-bold">AutoCare Demo</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                            Local prototype workspace. Your demo data stays in this browser.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Mobile overlay */}
            {mobileMenu && (
                <button
                    aria-label="Close menu overlay"
                    onClick={() => setMobileMenu(false)}
                    className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
                />
            )}

            {/* Main */}
            <main className="min-h-screen lg:pl-[260px]">
                <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#090d16]/90 sm:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMobileMenu(true)}
                            aria-label="Open menu"
                            className="rounded-xl border border-slate-200 p-2.5 dark:border-white/10 lg:hidden"
                        >
                            <Menu size={19} />
                        </button>

                        <div>
                            <p className="text-sm font-bold">{settings.title}</p>
                            <p className="hidden text-xs text-slate-400 sm:block">
                                {settings.subtitle}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            aria-label="Notifications"
                            onClick={() => setActiveSection("appointments")}
                            className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 dark:border-white/10 dark:text-slate-300"
                        >
                            <Bell size={18} />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-500" />
                        </button>

                        <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3 dark:border-white/10">
                            <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-black text-white ${accentClasses.button}`}>
                                {user?.name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "AC"}
                            </span>
                            <div className="hidden sm:block">
                                <p className="max-w-[150px] truncate text-xs font-bold">
                                    {user?.name || "AutoCare User"}
                                </p>
                                <p className="text-[10px] capitalize text-slate-400">
                                    {role} account
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-[1500px] p-5 sm:p-8">
                    <section id="overview" className="mb-8">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${accentClasses.text}`}>
                                    {settings.greeting}
                                </p>
                                <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                                    {activeSection === "overview"
                                        ? `Welcome back${user?.name ? `, ${user.name.split(" ")[0]}` : ""}!`
                                        : settings.nav.find((item) => item.id === activeSection)?.label}
                                </h1>
                                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                                    Here is what is happening at your service center.
                                </p>
                            </div>

                            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-600">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                                Demo workspace active
                            </span>
                        </div>
                    </section>

                    {/* Stats */}
                    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {roleStats.map((stat, index) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/[0.07] dark:bg-[#111927]"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentClasses.icon}`}>
                                            <Icon size={20} />
                                        </span>
                                        <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-500">
                                            <ArrowUpRight size={14} />
                                            {stat.change}
                                        </span>
                                    </div>
                                    <p className="mt-5 text-2xl font-black tracking-tight">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                                        {stat.label}
                                    </p>
                                </div>
                            );
                        })}
                    </section>

                    {/* Main content */}
                    <section className="mt-7 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
                        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/[0.07] dark:bg-[#111927]">
                            <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-white/[0.07]">
                                <div>
                                    <h2 className="font-bold">
                                        {role === "customer"
                                            ? "My Recent Services"
                                            : role === "staff"
                                                ? "My Assigned Jobs"
                                                : "Recent Appointments"}
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Sample records from your demo workspace
                                    </p>
                                </div>
                                <button
                                    onClick={() => setActiveSection("appointments")}
                                    className={`flex items-center gap-1 text-xs font-bold ${accentClasses.text}`}
                                >
                                    View all <ArrowRight size={14} />
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[620px] text-left text-sm">
                                    <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-white/[0.025]">
                                        <tr>
                                            <th className="px-5 py-4">Reference</th>
                                            <th className="px-5 py-4">Vehicle / Customer</th>
                                            <th className="px-5 py-4">Service</th>
                                            <th className="px-5 py-4">Schedule</th>
                                            <th className="px-5 py-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
                                        {(role === "customer"
                                            ? demoRecords.slice(0, 2)
                                            : demoRecords
                                        ).map((record) => (
                                            <tr key={record.id}>
                                                <td className="px-5 py-4 font-bold">{record.id}</td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold">
                                                        {role === "customer" ? "My Vehicle" : record.customer}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-400">
                                                        {record.vehicle}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-4 text-slate-500 dark:text-slate-300">
                                                    {record.service}
                                                </td>
                                                <td className="px-5 py-4 text-xs text-slate-500">
                                                    {record.date}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${statusStyle[record.status]}`}>
                                                        {record.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Quick actions */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/[0.07] dark:bg-[#111927]">
                            <h2 className="font-bold">Quick Actions</h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Common tasks for your workspace
                            </p>

                            <div className="mt-5 space-y-3">
                                {(role === "customer"
                                    ? [
                                        { label: "Book a Service", icon: CalendarDays, section: "appointments" },
                                        { label: "My Vehicles", icon: CarFront, section: "vehicles" },
                                        { label: "Service History", icon: ClipboardList, section: "history" },
                                        { label: "Payments & Invoices", icon: CreditCard, section: "payments" },
                                    ]
                                    : role === "staff"
                                        ? [
                                            { label: "View Assigned Jobs", icon: ClipboardList, section: "jobs" },
                                            { label: "Today's Appointments", icon: CalendarDays, section: "appointments" },
                                            { label: "Customer Records", icon: Users, section: "customers" },
                                        ]
                                        : [
                                            { label: "Manage Appointments", icon: CalendarDays, section: "appointments" },
                                            { label: "Customer Directory", icon: Users, section: "customers" },
                                            { label: "Service Management", icon: Wrench, section: "services" },
                                            { label: "Business Reports", icon: Activity, section: "reports" },
                                        ]
                                ).map((action) => {
                                    const Icon = action.icon;

                                    return (
                                        <button
                                            key={action.section}
                                            onClick={() => setActiveSection(action.section)}
                                            className="group flex w-full items-center justify-between rounded-xl border border-slate-100 p-3.5 text-left transition hover:border-amber-500/30 hover:bg-amber-500/[0.04] dark:border-white/[0.06] dark:hover:bg-amber-500/[0.05]"
                                        >
                                            <span className="flex items-center gap-3">
                                                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accentClasses.icon}`}>
                                                    <Icon size={17} />
                                                </span>
                                                <span className="text-xs font-semibold">{action.label}</span>
                                            </span>
                                            <ArrowRight size={15} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-500" />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Demo notice */}
                    <div className="mt-7 flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                        <Gauge size={19} className="mt-0.5 shrink-0 text-amber-500" />
                        <div>
                            <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                                Demo data preview
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                These dashboard figures and service records are sample data for the frontend prototype. They are not live bookings, payments or workshop records yet.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
