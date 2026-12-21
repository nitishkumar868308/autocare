
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [dark, setDark] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("autocare-theme");
        const isDark = saved ? saved === "dark" : true;

        document.documentElement.classList.toggle("dark", isDark);
        setDark(isDark);
        setMounted(true);
    }, []);

    function toggleTheme() {
        const next = !dark;

        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("autocare-theme", next ? "dark" : "light");
        setDark(next);
    }

    if (!mounted) {
        return (
            <button
                type="button"
                aria-label="Change theme"
                className="h-10 w-10 rounded-xl border border-slate-200 dark:border-white/10"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-amber-500 hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}
