
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    ArrowRight,
    ShieldCheck,
    Settings,
    Gauge,
    Wrench,
    Clock3,
    CheckCircle2,
    Star,
    CarFront,
    Cog,
    CircleCheck,
} from "lucide-react";

const phrases = [
    "Better Performance.",
    "Professional Repairs.",
    "Reliable Vehicle Care.",
    "Confident Journeys.",
];

const services = [
    {
        icon: Settings,
        title: "General Maintenance",
        description: "Routine maintenance to help keep your vehicle reliable.",
    },
    {
        icon: Gauge,
        title: "Engine Diagnostics",
        description: "Identify vehicle issues with professional diagnostics.",
    },
    {
        icon: Wrench,
        title: "Mechanical Repairs",
        description: "Quality-focused repairs for essential vehicle systems.",
    },
];

const benefits = [
    "Professional service approach",
    "Clear communication",
    "Quality-focused repairs",
    "Customer-first experience",
];

function TypingHeadline() {
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [characterIndex, setCharacterIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];
        let delay = deleting ? 45 : 85;

        if (!deleting && characterIndex === currentPhrase.length) {
            delay = 1800;
        } else if (deleting && characterIndex === 0) {
            delay = 350;
        }

        const timer = window.setTimeout(() => {
            if (!deleting && characterIndex === currentPhrase.length) {
                setDeleting(true);
                return;
            }

            if (deleting && characterIndex === 0) {
                setDeleting(false);
                setPhraseIndex((previous) => (previous + 1) % phrases.length);
                return;
            }

            setCharacterIndex((previous) =>
                deleting ? previous - 1 : previous + 1
            );
        }, delay);

        return () => window.clearTimeout(timer);
    }, [characterIndex, deleting, phraseIndex]);

    return (
        <span
            aria-label={phrases[phraseIndex]}
            className="inline-block min-h-[1.25em] text-amber-400"
        >
            {phrases[phraseIndex].slice(0, characterIndex)}
            <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-1 animate-pulse bg-amber-400" />
        </span>
    );
}

export default function PublicHome() {
    return (
        <>
            {/* HERO SECTION */}

            <section className="relative isolate min-h-[650px] overflow-hidden bg-[#080e19] lg:min-h-[720px]">
                {/* Background Video */}

                <video
                    className="absolute inset-0 -z-30 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=85"
                >
                    <source src="/videos/garage-hero.mp4" type="video/mp4" />
                </video>

                {/* Dark Overlay */}

                <div className="absolute inset-0 -z-20 bg-[#080e19]/75" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080e19] via-[#080e19]/90 to-[#080e19]/35" />
                <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#080e19] to-transparent" />

                {/* Decorative Lights */}

                <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 animate-pulse-soft rounded-full bg-amber-500/10 blur-[100px]" />
                <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-orange-500/10 blur-[100px]" />

                <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 lg:min-h-[720px] lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
                    {/* Hero Text */}

                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-md sm:text-xs">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                            Professional Automotive Service
                        </div>

                        <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[78px]">
                            Your Vehicle.
                            <span className="mt-2 block">Our Expertise.</span>
                        </h1>

                        <div className="mt-5 min-h-[54px] text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                            <TypingHeadline />
                        </div>

                        <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
                            From routine maintenance to professional repairs and vehicle
                            diagnostics, discover a better approach to automotive care.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/services"
                                className="group relative inline-flex h-13 items-center gap-3 overflow-hidden rounded-xl bg-amber-500 px-6 text-sm font-bold text-white shadow-xl shadow-amber-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-600 hover:shadow-amber-500/40 animate-pulse"
                            >
                                <span className="relative z-10">Explore Services</span>

                                <ArrowRight
                                    size={18}
                                    className="relative z-10 animate-[bounce_1.5s_ease-in-out_infinite] transition-transform group-hover:translate-x-2"
                                />

                                <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                            </Link>

                            <Link
                                href="/contact"
                                className="group inline-flex h-13 animate-[float_4s_ease-in-out_infinite] items-center rounded-xl border border-white/25 bg-white/5 px-6 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-amber-400 hover:bg-white/10 hover:shadow-lg hover:shadow-amber-500/10"
                            >
                                Contact Us
                            </Link>
                        </div>

                        kuch alag sa animation lago

                        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-7">
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
                                <ShieldCheck size={19} className="text-amber-400" />
                                Quality-focused care
                            </div>

                            <div className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
                                <Clock3 size={19} className="text-amber-400" />
                                Convenient service
                            </div>
                        </div>
                    </div>

                    {/* Floating Visual Elements */}

                    <div className="relative hidden h-[450px] items-center justify-center lg:flex">
                        {/* Main floating card */}

                        <div className="relative z-10 w-[310px] animate-float rounded-[30px] border border-white/15 bg-white/[0.09] p-7 shadow-2xl shadow-black/30 backdrop-blur-2xl">
                            <div className="flex items-center justify-between">
                                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-lg shadow-amber-500/30">
                                    <CarFront size={30} />
                                </span>
                                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                    Vehicle Care
                                </span>
                            </div>

                            <h3 className="mt-7 text-2xl font-black text-white">
                                Complete Vehicle Care
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-300">
                                Maintenance, diagnostics and repair services in one place.
                            </p>

                            <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                                {[
                                    "Vehicle inspection",
                                    "Mechanical maintenance",
                                    "Performance diagnostics",
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-3 text-xs font-medium text-slate-200"
                                    >
                                        <CircleCheck size={16} className="text-amber-400" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Floating top card */}

                        <div className="absolute -right-2 top-5 z-20 animate-float-slow rounded-2xl border border-white/15 bg-[#111c2d]/90 p-4 shadow-xl backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                                    <Settings size={21} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-white">
                                        Maintenance
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                        Vehicle care
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating bottom card */}

                        <div className="absolute -bottom-1 -left-5 z-20 animate-float rounded-2xl border border-white/15 bg-[#111c2d]/95 p-4 shadow-xl backdrop-blur-xl [animation-delay:1s]">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                                    <ShieldCheck size={21} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-white">
                                        Quality Focus
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                        Customer-first approach
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating decorative gear */}

                        <div className="absolute -right-8 bottom-20 animate-spin rounded-full border border-amber-400/20 p-5 [animation-duration:25s]">
                            <Cog size={38} className="text-amber-400/40" />
                        </div>

                        <div className="absolute left-0 top-10 h-4 w-4 animate-pulse rounded-full bg-amber-400/70 blur-[1px]" />
                        <div className="absolute bottom-14 right-16 h-3 w-3 animate-pulse rounded-full bg-orange-300/70" />
                    </div>
                </div>

                {/* Bottom Scroll Indicator */}

                <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 lg:flex">
                    Scroll to explore
                    <span className="h-8 w-px animate-pulse bg-amber-400" />
                </div>
            </section>

            {/* TRUST STRIP */}

            <section className="border-b border-slate-200 bg-white dark:border-white/[0.07] dark:bg-[#0c1320]">
                <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
                    {[
                        "Customer-focused service",
                        "Professional approach",
                        "Vehicle care solutions",
                        "Clear communication",
                    ].map((item) => (
                        <div key={item} className="flex items-center gap-3">
                            <CheckCircle2 size={20} className="shrink-0 text-amber-500" />
                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* SERVICES PREVIEW */}

            <section className="bg-slate-50 py-20 dark:bg-[#090d16]">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                                What We Do
                            </p>

                            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                Services for Your Vehicle
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
                                Explore vehicle maintenance and repair service categories.
                            </p>
                        </div>

                        <Link
                            href="/services"
                            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 dark:text-amber-400"
                        >
                            View All Services <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#111827] dark:hover:shadow-black/20"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white dark:text-amber-400">
                                        <Icon size={26} />
                                    </div>

                                    <h3 className="mt-7 text-xl font-bold text-slate-900 dark:text-white">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                                        {service.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ABOUT PREVIEW */}

            <section className="bg-white py-20 dark:bg-[#0c1320]">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl">
                        <img
                            src="https://images.unsplash.com/photo-1632823471565-1ecdf5c6f4e4?auto=format&fit=crop&w=1200&q=85"
                            alt="Vehicle being inspected"
                            loading="lazy"
                            className="h-[380px] w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />

                        <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/20 bg-black/40 px-5 py-4 text-white backdrop-blur-lg">
                            <Star size={21} className="fill-amber-400 text-amber-400" />
                            <span className="text-sm font-bold">Care That Matters</span>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                            Why AutoCare
                        </p>

                        <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 dark:text-white sm:text-4xl">
                            Your Vehicle Deserves the Right Attention.
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-slate-500 dark:text-slate-400">
                            Vehicle maintenance is about more than fixing problems. It is
                            about understanding your needs, communicating clearly and
                            providing a dependable service experience.
                        </p>

                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                            {benefits.map((benefit) => (
                                <div key={benefit} className="flex items-center gap-3">
                                    <CheckCircle2 size={19} className="shrink-0 text-amber-500" />
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        {benefit}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            className="mt-9 inline-flex h-12 items-center gap-3 rounded-xl bg-slate-900 px-6 text-sm font-bold text-white transition hover:bg-amber-500 dark:bg-white dark:text-slate-900 dark:hover:bg-amber-500 dark:hover:text-white"
                        >
                            About AutoCare <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}

            <section className="bg-amber-500">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 py-14 sm:flex-row sm:items-center lg:px-8">
                    <div>
                        <h2 className="text-3xl font-black text-white">
                            Need Help With Your Vehicle?
                        </h2>
                        <p className="mt-2 text-sm text-amber-50">
                            Get in touch with our team to discuss your vehicle service needs.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex h-12 shrink-0 items-center gap-3 rounded-xl bg-white px-6 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                    >
                        Contact Our Team <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </>
    );
}
