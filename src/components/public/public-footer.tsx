
import Link from "next/link";
import { Wrench, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";

const footerLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

export default function PublicFooter() {
    return (
        <footer className="border-t border-slate-200 bg-white dark:border-white/[0.07] dark:bg-[#080c14]">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
                <div className="lg:col-span-2">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white">
                            <Wrench size={22} />
                        </span>
                        <span className="text-2xl font-black text-slate-900 dark:text-white">
                            Auto<span className="text-amber-500">Care</span>
                        </span>
                    </Link>

                    <p className="mt-5 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
                        Professional automotive care, dependable vehicle maintenance and
                        quality service. Your vehicle deserves the right attention.
                    </p>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                        Drive with confidence.
                    </p>
                </div>

                <div>
                    <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
                        Quick Links
                    </h3>

                    <div className="space-y-3">
                        {footerLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="flex items-center gap-2 text-sm text-slate-500 transition hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                            >
                                {link.name} <ArrowUpRight size={13} />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
                        Contact Information
                    </h3>

                    <div className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                        <p className="flex items-start gap-3">
                            <MapPin size={17} className="mt-0.5 shrink-0 text-amber-500" />
                            Your business address
                        </p>
                        <p className="flex items-center gap-3">
                            <Phone size={17} className="shrink-0 text-amber-500" />
                            Your contact number
                        </p>
                        <p className="flex items-center gap-3">
                            <Mail size={17} className="shrink-0 text-amber-500" />
                            info@example.com
                        </p>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-200 dark:border-white/[0.07]">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-5 text-xs text-slate-400 sm:flex-row lg:px-8">
                    <p>© 2026 AutoCare. All rights reserved.</p>
                    <p>Built for better vehicle care.</p>
                </div>
            </div>
        </footer>
    );
}
