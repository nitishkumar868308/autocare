
"use client";

import { FormEvent, useState } from "react";
import {
    MapPin,
    Phone,
    Mail,
    Clock3,
    Send,
    CheckCircle2,
} from "lucide-react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [success, setSuccess] = useState(false);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const existing = JSON.parse(
            localStorage.getItem("autocare_contact_messages") || "[]"
        );

        const newMessage = {
            id: crypto.randomUUID(),
            ...form,
            createdAt: new Date().toISOString(),
            status: "new",
        };

        localStorage.setItem(
            "autocare_contact_messages",
            JSON.stringify([newMessage, ...existing])
        );

        setSuccess(true);
        setForm({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    }

    return (
        <>
            <section className="bg-[#0b1220] px-5 py-24 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                    We Are Here to Help
                </p>
                <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">
                    Contact Us
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    Have a question about your vehicle or our services? Send us a message.
                </p>
            </section>

            <section className="bg-slate-50 py-20 dark:bg-[#090d16]">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                            Get in Touch
                        </p>
                        <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
                            Let&apos;s Talk About Your Vehicle.
                        </h2>
                        <p className="mt-5 text-sm leading-8 text-slate-500 dark:text-slate-400">
                            Contact AutoCare for service enquiries, general questions and
                            information about vehicle maintenance.
                        </p>

                        <div className="mt-9 space-y-5">
                            {[
                                {
                                    icon: MapPin,
                                    title: "Our Location",
                                    value: "Add your business address here",
                                },
                                {
                                    icon: Phone,
                                    title: "Phone Number",
                                    value: "Add your contact number here",
                                },
                                {
                                    icon: Mail,
                                    title: "Email Address",
                                    value: "info@example.com",
                                },
                                {
                                    icon: Clock3,
                                    title: "Business Hours",
                                    value: "Add your business hours here",
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.title} className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                            <Icon size={21} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                {item.value}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9 dark:border-white/10 dark:bg-[#111827] dark:shadow-black/10">
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                            Send Us a Message
                        </h2>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            Fill in the details below and submit your enquiry.
                        </p>

                        {success && (
                            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 size={19} className="shrink-0" />
                                <p>
                                    Your message has been saved in this browser&apos;s local
                                    demo storage.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        Full Name *
                                    </label>
                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({ ...form, name: e.target.value })
                                        }
                                        placeholder="Your name"
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        Email Address *
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({ ...form, email: e.target.value })
                                        }
                                        placeholder="you@example.com"
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        Phone Number
                                    </label>
                                    <input
                                        value={form.phone}
                                        onChange={(e) =>
                                            setForm({ ...form, phone: e.target.value })
                                        }
                                        placeholder="Your phone number"
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        Subject *
                                    </label>
                                    <input
                                        required
                                        value={form.subject}
                                        onChange={(e) =>
                                            setForm({ ...form, subject: e.target.value })
                                        }
                                        placeholder="How can we help?"
                                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                                    Your Message *
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    value={form.message}
                                    onChange={(e) =>
                                        setForm({ ...form, message: e.target.value })
                                    }
                                    placeholder="Write your message here..."
                                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-amber-500 px-6 text-sm font-bold text-white shadow-lg shadow-amber-500/20 transition hover:bg-amber-600 active:scale-[0.99] sm:w-auto"
                            >
                                Send Message <Send size={17} />
                            </button>

                            <p className="text-xs leading-5 text-slate-400">
                                Demo mode: messages are stored only in this browser. They are
                                not sent to an email address or server.
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
