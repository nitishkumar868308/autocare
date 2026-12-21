
import type { Metadata } from "next";
import Link from "next/link";
import {
    Settings,
    Gauge,
    Wrench,
    BatteryCharging,
    Disc3,
    Snowflake,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Our Services",
    description: "Explore AutoCare vehicle maintenance and repair services.",
};

const services = [
    {
        icon: Settings,
        title: "General Maintenance",
        description:
            "Routine vehicle maintenance and inspection to support reliable everyday performance.",
        features: ["Routine inspection", "Maintenance checks", "Vehicle condition review"],
    },
    {
        icon: Gauge,
        title: "Engine Diagnostics",
        description:
            "Diagnostic checks to help identify engine warning indicators and vehicle performance issues.",
        features: ["Diagnostic scanning", "Fault identification", "Performance checks"],
    },
    {
        icon: Wrench,
        title: "Mechanical Repairs",
        description:
            "Mechanical repair services for common vehicle systems and components.",
        features: ["Mechanical inspection", "Repair assessment", "Component servicing"],
    },
    {
        icon: BatteryCharging,
        title: "Battery Services",
        description:
            "Battery condition checks and assistance with common battery-related issues.",
        features: ["Battery inspection", "Charging checks", "Battery replacement assessment"],
    },
    {
        icon: Disc3,
        title: "Brake Services",
        description:
            "Brake system inspection and maintenance to help keep your vehicle safe.",
        features: ["Brake inspection", "Brake component checks", "Maintenance assessment"],
    },
    {
        icon: Snowflake,
        title: "AC & Cooling",
        description:
            "Air conditioning and cooling system checks for better vehicle comfort and operation.",
        features: ["AC inspection", "Cooling system checks", "Performance assessment"],
    },
];

export default function ServicesPage() {
    return (
        <>
            <section className="bg-[#0b1220] px-5 py-24 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                    What We Offer
                </p>
                <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">
                    Our Services
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    Explore automotive maintenance, inspection and repair service
                    categories designed around your vehicle&apos;s needs.
                </p>
            </section>

            <section className="bg-slate-50 py-20 dark:bg-[#090d16]">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <article
                                    key={service.title}
                                    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl dark:border-white/10 dark:bg-[#111827]"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white dark:text-amber-400">
                                        <Icon size={27} />
                                    </div>

                                    <h2 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                                        {service.title}
                                    </h2>

                                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                                        {service.description}
                                    </p>

                                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-white/10">
                                        {service.features.map((feature) => (
                                            <p
                                                key={feature}
                                                className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
                                            >
                                                <CheckCircle2 size={15} className="text-amber-500" />
                                                {feature}
                                            </p>
                                        ))}
                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 dark:text-amber-400"
                                    >
                                        Enquire About Service <ArrowRight size={16} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-amber-500 px-5 py-16 text-center">
                <h2 className="text-3xl font-black text-white">
                    Looking for a Vehicle Service?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-amber-50">
                    Contact our team to discuss your vehicle and the service you need.
                </p>
                <Link
                    href="/contact"
                    className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                >
                    Get in Touch <ArrowRight size={17} />
                </Link>
            </section>
        </>
    );
}
