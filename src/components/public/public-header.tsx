
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
    Menu,
    X,
    Wrench,
    ArrowRight,
    ChevronRight,
    UserRound,
    LogOut,
    LayoutDashboard,
} from "lucide-react";

import ThemeToggle from "../shared/theme-toggle";
import SignInModal from "./sign-in-modal";

import {
    AuthSession,
    AUTH_CHANGE_EVENT,
    getCurrentUser,
    getDashboardRoute,
    logoutUser,
} from "@/lib/autocare-auth";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

export default function PublicHeader() {
    const pathname = usePathname();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [signInOpen, setSignInOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [user, setUser] = useState<AuthSession | null>(null);

    useEffect(() => {
        const syncUser = () => setUser(getCurrentUser());

        syncUser();

        window.addEventListener(AUTH_CHANGE_EVENT, syncUser);
        window.addEventListener("storage", syncUser);

        return () => {
            window.removeEventListener(AUTH_CHANGE_EVENT, syncUser);
            window.removeEventListener("storage", syncUser);
        };
    }, []);

    const handleLogout = () => {
        logoutUser();
        setUser(null);
        setProfileOpen(false);
        setMobileOpen(false);
        window.location.assign("/");
    };

    const dashboardRoute = user
        ? getDashboardRoute(user.role)
        : "/";

    const initials = user?.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 shadow-sm shadow-slate-950/[0.02] backdrop-blur-2xl dark:border-white/[0.07] dark:bg-[#090d16]/85">
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={() => setMobileOpen(false)}
                        className="group flex shrink-0 items-center gap-3"
                    >
                        <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-500/25 transition-all duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
                            <Wrench size={22} />
                            <span className="absolute -inset-1 -z-10 rounded-xl bg-amber-400/30 opacity-0 blur-md transition group-hover:opacity-100" />
                        </span>

                        <span>
                            <span className="block text-xl font-black tracking-tight text-slate-900 dark:text-white">
                                Auto<span className="text-amber-500">Care</span>
                            </span>
                            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                Automotive Service Center
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-1 lg:flex">
                        {navigation.map((item) => {
                            const active = pathname === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`group relative rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${active
                                            ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                                        }`}
                                >
                                    {item.name}
                                    <span
                                        className={`absolute bottom-1.5 left-4 right-4 h-[2px] origin-left rounded-full bg-amber-500 transition-transform duration-300 ${active
                                                ? "scale-x-100"
                                                : "scale-x-0 group-hover:scale-x-100"
                                            }`}
                                    />
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-3 lg:flex">
                        <ThemeToggle />

                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 transition hover:border-amber-400 dark:border-white/10 dark:bg-white/[0.04]"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-white">
                                        {initials}
                                    </span>

                                    <span className="max-w-[125px] text-left">
                                        <span className="block truncate text-sm font-bold text-slate-900 dark:text-white">
                                            {user.name}
                                        </span>
                                        <span className="block text-[10px] capitalize text-slate-400">
                                            {user.role} account
                                        </span>
                                    </span>

                                    <ChevronRight
                                        size={15}
                                        className={`text-slate-400 transition-transform ${profileOpen ? "rotate-90" : ""
                                            }`}
                                    />
                                </button>

                                {profileOpen && (
                                    <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-[#111927]">
                                        <div className="border-b border-slate-100 px-3 py-3 dark:border-white/10">
                                            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                                                {user.name}
                                            </p>
                                            <p className="truncate text-xs text-slate-400">
                                                {user.email}
                                            </p>
                                        </div>

                                        <Link
                                            href={dashboardRoute}
                                            onClick={() => setProfileOpen(false)}
                                            className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-amber-500/10 hover:text-amber-600 dark:text-slate-200"
                                        >
                                            <LayoutDashboard size={17} />
                                            Dashboard
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => setSignInOpen(true)}
                                className="group relative flex h-11 items-center gap-2 overflow-hidden rounded-xl bg-amber-500 px-5 text-sm font-bold text-white shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-600"
                            >
                                <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[250%]" />
                                <span className="relative">Sign In</span>
                                <ArrowRight size={16} className="relative transition-transform group-hover:translate-x-1" />
                            </button>
                        )}
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <ThemeToggle />

                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:border-amber-400 hover:text-amber-500 dark:border-white/10 dark:text-white"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`grid overflow-hidden transition-all duration-500 lg:hidden ${mobileOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <div className="min-h-0">
                        <div className="border-t border-slate-200 bg-white/95 px-5 py-5 dark:border-white/10 dark:bg-[#0d1421]/95">
                            {user && (
                                <div className="mb-4 flex items-center gap-3 rounded-xl bg-amber-500/10 p-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-sm font-black text-white">
                                        {initials}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                                            {user.name}
                                        </p>
                                        <p className="text-xs capitalize text-slate-500">
                                            {user.role} account
                                        </p>
                                    </div>
                                </div>
                            )}

                            <nav className="space-y-1">
                                {navigation.map((item) => {
                                    const active = pathname === item.href;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${active
                                                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.05]"
                                                }`}
                                        >
                                            {item.name}
                                            <ChevronRight size={17} className="text-slate-400" />
                                        </Link>
                                    );
                                })}
                            </nav>

                            {user ? (
                                <div className="mt-4 space-y-2">
                                    <Link
                                        href={dashboardRoute}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 font-bold text-white"
                                    >
                                        <LayoutDashboard size={17} />
                                        Dashboard
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 font-bold text-red-500"
                                    >
                                        <LogOut size={17} />
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        setMobileOpen(false);
                                        setSignInOpen(true);
                                    }}
                                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 font-bold text-white"
                                >
                                    Sign In <ArrowRight size={17} />
                                </button>
                            )}

                            <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                                Professional Vehicle Care
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            <SignInModal
                open={signInOpen}
                onClose={() => setSignInOpen(false)}
            />
        </>
    );
}
