
"use client";

import { FormEvent, useEffect, useState } from "react";
import {
    ArrowRight,
    ArrowLeft,
    LockKeyhole,
    Mail,
    User,
    Phone,
    X,
    Wrench,
    Eye,
    EyeOff,
} from "lucide-react";

import {
    loginUser,
    registerCustomer,
    getDashboardRoute,
} from "@/lib/autocare-auth";

interface SignInModalProps {
    open: boolean;
    onClose: () => void;
}

export default function SignInModal({
    open,
    onClose,
}: SignInModalProps) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    useEffect(() => {
        if (!open) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [open, onClose]);

    useEffect(() => {
        if (open) {
            setError("");
            setSuccess("");
        }
    }, [open]);

    if (!open) return null;

    const updateField = (field: keyof typeof form, value: string) => {
        setForm((current) => ({ ...current, [field]: value }));
    };

    const switchMode = (signup: boolean) => {
        setIsSignUp(signup);
        setError("");
        setSuccess("");
        setShowPassword(false);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            if (isSignUp) {
                if (form.password !== form.confirmPassword) {
                    throw new Error("Passwords do not match.");
                }

                const user = registerCustomer({
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    password: form.password,
                });

                setSuccess("Account created successfully!");

                window.setTimeout(() => {
                    window.location.assign(getDashboardRoute(user.role));
                }, 500);
            } else {
                const user = loginUser(form.email, form.password);

                setSuccess("Login successful! Redirecting...");

                window.setTimeout(() => {
                    window.location.assign(getDashboardRoute(user.role));
                }, 400);
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
            setLoading(false);
        }
    };

    const inputClass =
        "h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.07]";

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="relative my-auto w-full max-w-4xl [perspective:1600px]">
                <button
                    onClick={onClose}
                    aria-label="Close sign in"
                    className="absolute -right-2 -top-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-white shadow-xl transition hover:rotate-90 hover:bg-amber-500"
                >
                    <X size={19} />
                </button>

                <div
                    className={`relative min-h-[570px] w-full transition-transform duration-700 [transform-style:preserve-3d] ${isSignUp ? "[transform:rotateY(180deg)]" : ""
                        }`}
                >
                    {/* Sign In Face */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl [backface-visibility:hidden] dark:bg-[#111927]">
                        <div className="grid min-h-[570px] md:grid-cols-2">
                            <div className="relative hidden overflow-hidden bg-[#111927] p-10 text-white md:flex md:flex-col md:justify-between">
                                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
                                <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

                                <div className="relative">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500">
                                            <Wrench size={23} />
                                        </span>
                                        <span className="text-2xl font-black">
                                            Auto<span className="text-amber-400">Care</span>
                                        </span>
                                    </div>
                                </div>

                                <div className="relative">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                                        Welcome Back
                                    </p>
                                    <h2 className="text-4xl font-black leading-tight">
                                        Your Vehicle.
                                        <br />
                                        Our Priority.
                                    </h2>
                                    <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
                                        Access your AutoCare account and manage
                                        your vehicle service experience.
                                    </p>
                                </div>

                                <p className="relative text-xs text-slate-500">
                                    Professional Automotive Service Center
                                </p>
                            </div>

                            <div className="flex flex-col justify-center p-7 sm:p-10">
                                <div className="mb-8">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                                        Account Access
                                    </p>
                                    <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                                        Sign In
                                    </h2>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                                        Enter your account details to continue.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="Email address"
                                            value={form.email}
                                            onChange={(e) => updateField("email", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div className="relative">
                                        <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            autoComplete="current-password"
                                            placeholder="Password"
                                            value={form.password}
                                            onChange={(e) => updateField("password", e.target.value)}
                                            className={inputClass}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-500"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>

                                    {error && (
                                        <p className="rounded-xl bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500">
                                            {error}
                                        </p>
                                    )}

                                    {success && (
                                        <p className="rounded-xl bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-600">
                                            {success}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 font-bold text-white shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loading ? "Please wait..." : "Sign In"}
                                        {!loading && <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />}
                                    </button>
                                </form>

                                <div className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                                    Don't have an account?{" "}
                                    <button
                                        onClick={() => switchMode(true)}
                                        className="font-bold text-amber-600 hover:text-amber-500"
                                    >
                                        Sign Up
                                    </button>
                                </div>

                                <p className="mt-5 text-center text-[10px] leading-5 text-slate-400">
                                    Demo accounts are available for authorized
                                    Staff and Admin users.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sign Up Face */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-[#111927]">
                        <div className="grid min-h-[570px] md:grid-cols-2">
                            <div className="relative hidden overflow-hidden bg-[#111927] p-10 text-white md:flex md:flex-col md:justify-between">
                                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />

                                <div className="relative flex items-center gap-3">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500">
                                        <Wrench size={23} />
                                    </span>
                                    <span className="text-2xl font-black">
                                        Auto<span className="text-amber-400">Care</span>
                                    </span>
                                </div>

                                <div className="relative">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                                        Join AutoCare
                                    </p>
                                    <h2 className="text-4xl font-black leading-tight">
                                        Better Care.
                                        <br />
                                        Better Journeys.
                                    </h2>
                                    <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
                                        Create your customer account to keep
                                        track of your vehicle service journey.
                                    </p>
                                </div>

                                <p className="relative text-xs text-slate-500">
                                    Your Vehicle Care Partner
                                </p>
                            </div>

                            <div className="flex flex-col justify-center p-7 sm:p-10">
                                <button
                                    onClick={() => switchMode(false)}
                                    className="mb-5 flex items-center gap-2 self-start text-xs font-bold text-slate-500 transition hover:text-amber-500"
                                >
                                    <ArrowLeft size={15} />
                                    Back to Sign In
                                </button>

                                <div className="mb-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                                        Create Account
                                    </p>
                                    <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                                        Sign Up
                                    </h2>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                                        Register as an AutoCare customer.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-3">
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                                        <input
                                            required
                                            placeholder="Full name"
                                            autoComplete="name"
                                            value={form.name}
                                            onChange={(e) => updateField("name", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email address"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={(e) => updateField("email", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Phone number"
                                            autoComplete="tel"
                                            value={form.phone}
                                            onChange={(e) => updateField("phone", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div className="relative">
                                        <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            minLength={6}
                                            placeholder="Create password"
                                            autoComplete="new-password"
                                            value={form.password}
                                            onChange={(e) => updateField("password", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    <div className="relative">
                                        <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            minLength={6}
                                            placeholder="Confirm password"
                                            autoComplete="new-password"
                                            value={form.confirmPassword}
                                            onChange={(e) => updateField("confirmPassword", e.target.value)}
                                            className={inputClass}
                                        />
                                    </div>

                                    {error && (
                                        <p className="rounded-xl bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500">
                                            {error}
                                        </p>
                                    )}

                                    {success && (
                                        <p className="rounded-xl bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-600">
                                            {success}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 font-bold text-white shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-600 disabled:opacity-60"
                                    >
                                        {loading ? "Creating account..." : "Create Account"}
                                        {!loading && <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />}
                                    </button>
                                </form>

                                <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">
                                    By creating an account, you agree to use
                                    this local demo service.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
