
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Gallery",
    description: "Explore the AutoCare automotive workshop gallery.",
};

const gallery = [
    {
        title: "Modern Workshop",
        category: "Workshop",
        image:
            "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Vehicle Inspection",
        category: "Inspection",
        image:
            "https://images.unsplash.com/photo-1632823471565-1ecdf5c6f4e4?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Professional Maintenance",
        category: "Maintenance",
        image:
            "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Engine Work",
        category: "Repairs",
        image:
            "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Automotive Technology",
        category: "Workshop",
        image:
            "https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Vehicle Care",
        category: "Maintenance",
        image:
            "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
    },
];

export default function GalleryPage() {
    return (
        <>
            <section className="bg-[#0b1220] px-5 py-24 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                    Our Work
                </p>
                <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">
                    AutoCare Gallery
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    A visual look at automotive workshops, vehicle care and service
                    environments.
                </p>
            </section>

            <section className="bg-slate-50 py-20 dark:bg-[#090d16]">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                                Photo Collection
                            </p>
                            <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
                                Explore Our Gallery
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400">
                            These are sample gallery photographs. Replace them with actual
                            workshop and business photographs before launch.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {gallery.map((item, index) => (
                            <article
                                key={item.title}
                                className={`group relative overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 ${index === 0 || index === 5 ? "lg:row-span-1" : ""
                                    }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6">
                                    <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                                        {item.category}
                                    </span>
                                    <h3 className="mt-3 text-xl font-bold text-white">
                                        {item.title}
                                    </h3>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
