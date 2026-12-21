
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Target, Users, Wrench } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about AutoCare and our approach to automotive service.",
};

export default function AboutPage() {
    return (
        <>
            <section className="bg-[#0b1220] px-5 py-24 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                    Get to Know Us
                </p>
                <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">
                    About AutoCare
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    A customer-focused approach to vehicle maintenance, repair and
                    automotive care.
                </p>
            </section>

            <section className="bg-white py-20 dark:bg-[#090d16]">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
                    <div className="overflow-hidden rounded-3xl">
                        <img
                            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=85"
                            alt="Automotive service workshop"
                            className="h-[420px] w-full object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                            Who We Are
                        </p>
                        <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 dark:text-white sm:text-4xl">
                            Focused on Better Vehicle Care.
                        </h2>
                        <p className="mt-6 text-sm leading-8 text-slate-500 dark:text-slate-400">
                            AutoCare is designed around a simple idea: vehicle owners should
                            have access to a professional, clear and convenient service
                            experience.
                        </p>
                        <p className="mt-4 text-sm leading-8 text-slate-500 dark:text-slate-400">
                            From routine maintenance to mechanical repairs and diagnostics,
                            our service approach focuses on understanding the vehicle,
                            explaining the work and keeping customers informed.
                        </p>
                        <Link
                            href="/services"
                            className="mt-8 inline-flex h-12 items-center gap-3 rounded-xl bg-amber-500 px-6 text-sm font-bold text-white transition hover:bg-amber-600"
                        >
                            Explore Our Services <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-20 dark:bg-[#0c1320]">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                            What Guides Us
                        </p>
                        <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
                            Our Core Values
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "Quality",
                                text: "A careful and quality-focused approach to every service task.",
                            },
                            {
                                icon: Users,
                                title: "Customer First",
                                text: "Clear communication and attention to customer requirements.",
                            },
                            {
                                icon: Target,
                                title: "Reliability",
                                text: "A consistent approach to vehicle care and service delivery.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#111827]"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
                                        <Icon size={26} />
                                    </div>
                                    <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-amber-500 px-5 py-16 text-center">
                <Wrench className="mx-auto text-white" size={35} />
                <h2 className="mt-5 text-3xl font-black text-white">
                    Let&apos;s Take Care of Your Vehicle.
                </h2>
                <Link
                    href="/contact"
                    className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-slate-900 hover:bg-slate-100"
                >
                    Contact Us <ArrowRight size={17} />
                </Link>
            </section>
        </>
    );
}
