
"use client";

import { Activity, useEffect, useState } from "react";
import {
    ArrowUpRight, CalendarDays, Car, CheckCircle2, Clock3,
    CreditCard, FileText, Package, Plus, Search, Users, Wrench,
} from "lucide-react";

type Role = "admin" | "staff" | "customer";

const pageInfo: Record<string, { title: string; description: string }> = {
    appointments: { title: "Appointments", description: "View and manage service appointments." },
    customers: { title: "Customers", description: "Customer information and service relationships." },
    vehicles: { title: "Vehicles", description: "Vehicle details and service records." },
    services: { title: "Services & Pricing", description: "Manage workshop services and pricing." },
    staff: { title: "Staff Management", description: "Manage your workshop team." },
    jobs: { title: "Job Management", description: "Track and manage workshop jobs." },
    invoices: { title: "Invoices & Payments", description: "Review invoices and payment records." },
    reports: { title: "Reports & Analytics", description: "Review business performance." },
    settings: { title: "Settings", description: "Manage your demo workspace preferences." },
    tasks: { title: "My Tasks", description: "Your assigned workshop tasks." },
    attendance: { title: "Attendance", description: "Your workshop attendance records." },
    profile: { title: "My Profile", description: "View your account information." },
    "book-service": { title: "Book a Service", description: "Schedule your next vehicle service." },
    "service-history": { title: "Service History", description: "Review your previous vehicle services." },
};

const seedAppointments = [
    { id: "APT-1001", customer: "John Carter", vehicle: "Toyota Corolla", service: "Full Service", date: "2026-12-22", time: "10:00 AM", status: "Confirmed" },
    { id: "APT-1002", customer: "Sarah Mitchell", vehicle: "Honda Civic", service: "Oil Change", date: "2026-12-22", time: "11:30 AM", status: "Pending" },
    { id: "APT-1003", customer: "Michael Brown", vehicle: "BMW 3 Series", service: "Brake Inspection", date: "2026-12-23", time: "09:00 AM", status: "In Progress" },
    { id: "APT-1004", customer: "Emily Davis", vehicle: "Mazda CX-5", service: "AC Repair", date: "2026-12-24", time: "02:00 PM", status: "Confirmed" },
];

const seedVehicles = [
    { id: "VH-001", customer: "John Carter", vehicle: "Toyota Corolla", plate: "KDA 123A", year: "2022" },
    { id: "VH-002", customer: "Sarah Mitchell", vehicle: "Honda Civic", plate: "KDB 456B", year: "2021" },
    { id: "VH-003", customer: "Michael Brown", vehicle: "BMW 3 Series", plate: "KDC 789C", year: "2023" },
];

const seedStaff = [
    { id: "ST-001", name: "Alex Morgan", role: "Senior Mechanic", status: "Available" },
    { id: "ST-002", name: "Daniel Wilson", role: "Auto Technician", status: "On Job" },
    { id: "ST-003", name: "Sophia Taylor", role: "Service Advisor", status: "Available" },
];

const seedServices = [
    { id: "SR-001", name: "Full Vehicle Service", category: "Maintenance", price: 120, duration: "2–3 hours" },
    { id: "SR-002", name: "Oil & Filter Change", category: "Maintenance", price: 45, duration: "45 minutes" },
    { id: "SR-003", name: "Brake Inspection", category: "Inspection", price: 60, duration: "1 hour" },
    { id: "SR-004", name: "AC Diagnosis & Repair", category: "Repair", price: 90, duration: "1–2 hours" },
];

const storeKey = "autocare_workspace_data";

function readData() {
    if (typeof window === "undefined") return null;

    const existing = localStorage.getItem(storeKey);
    if (existing) {
        try {
            return JSON.parse(existing);
        } catch {
            localStorage.removeItem(storeKey);
        }
    }

    const initial = {
        appointments: seedAppointments,
        vehicles: seedVehicles,
        staff: seedStaff,
        services: seedServices,
        jobs: [
            { id: "JOB-1001", title: "Toyota Corolla - Full Service", assigned: "Alex Morgan", status: "In Progress" },
            { id: "JOB-1002", title: "Honda Civic - Oil Change", assigned: "Daniel Wilson", status: "Pending" },
            { id: "JOB-1003", title: "BMW 3 Series - Brake Inspection", assigned: "Alex Morgan", status: "Completed" },
        ],
        tasks: [
            { id: "TSK-01", title: "Inspect Toyota Corolla brakes", status: "Pending" },
            { id: "TSK-02", title: "Complete oil change", status: "In Progress" },
            { id: "TSK-03", title: "Update vehicle service report", status: "Completed" },
        ],
    };

    localStorage.setItem(storeKey, JSON.stringify(initial));
    return initial;
}

function saveData(data: any) {
    localStorage.setItem(storeKey, JSON.stringify(data));
}

const money = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function StatCard({ title, value, note, icon: Icon }: any) {
    return (
        <div className="rounded-2xl border border-white/[0.07] bg-[#181915] p-5">
            <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/45">{title}</p>
                <div className="rounded-xl bg-white/[0.06] p-2.5 text-amber-400">
                    <Icon size={18} />
                </div>
            </div>
            <p className="mt-5 text-3xl font-bold tracking-tight text-white">{value}</p>
            <p className="mt-2 text-[11px] text-white/35">{note}</p>
        </div>
    );
}

function Status({ value }: { value: string }) {
    const color =
        value === "Completed" || value === "Confirmed" || value === "Available"
            ? "bg-emerald-400/10 text-emerald-400"
            : value === "In Progress" || value === "On Job"
                ? "bg-amber-400/10 text-amber-400"
                : "bg-white/10 text-white/50";

    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${color}`}>
            {value}
        </span>
    );
}

function Table({ columns, rows }: { columns: string[]; rows: any[] }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
                <thead>
                    <tr className="border-b border-white/[0.07]">
                        {columns.map((column) => (
                            <th key={column} className="px-4 py-4 text-[10px] font-bold uppercase tracking-wider text-white/35">
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.length ? rows.map((row, index) => (
                        <tr key={row.id || index} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02]">
                            {columns.map((column) => {
                                const value = row[column];
                                return (
                                    <td key={column} className="px-4 py-4 text-xs text-white/65">
                                        {column.toLowerCase() === "status" ? <Status value={value} /> : value ?? "—"}
                                    </td>
                                );
                            })}
                        </tr>
                    )) : (
                        <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-xs text-white/35">No records available.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default function DashboardPage({
    role,
    section,
}: {
    role: Role;
    section: string;
}) {
    const [data, setData] = useState<any>(null);
    const [query, setQuery] = useState("");
    const [bookingService, setBookingService] = useState("Full Vehicle Service");
    const [bookingVehicle, setBookingVehicle] = useState("Toyota Corolla");
    const [bookingDate, setBookingDate] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        setData(readData());
    }, []);

    if (!data) {
        return <div className="py-20 text-center text-sm text-white/40">Loading workspace...</div>;
    }

    const isAdmin = role === "admin";
    const isStaff = role === "staff";
    const isCustomer = role === "customer";

    const heading = section === "overview"
        ? role === "admin" ? "Business Overview" : role === "staff" ? "My Workspace" : "Welcome Back"
        : pageInfo[section]?.title || "Workspace";

    const description = section === "overview"
        ? "Here's what's happening in your AutoCare workspace today."
        : pageInfo[section]?.description || "Manage your AutoCare workspace.";

    const appointments = data.appointments;
    const vehicles = isCustomer
        ? data.vehicles.filter((v: any) => v.customer === "John Carter")
        : data.vehicles;

    const filteredAppointments = appointments.filter((item: any) =>
        Object.values(item).join(" ").toLowerCase().includes(query.toLowerCase())
    );

    function updateJob(id: string, status: string) {
        const updated = {
            ...data,
            jobs: data.jobs.map((job: any) => job.id === id ? { ...job, status } : job),
            tasks: data.tasks.map((task: any) => task.id === id ? { ...task, status } : task),
        };
        setData(updated);
        saveData(updated);
        setNotice("Record updated successfully.");
    }

    function createBooking(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!bookingDate) {
            setNotice("Please select an appointment date.");
            return;
        }

        const updated = {
            ...data,
            appointments: [
                {
                    id: `APT-${Date.now().toString().slice(-6)}`,
                    customer: "John Carter",
                    vehicle: bookingVehicle,
                    service: bookingService,
                    date: bookingDate,
                    time: "To be confirmed",
                    status: "Pending",
                },
                ...data.appointments,
            ],
        };

        setData(updated);
        saveData(updated);
        setNotice("Your demo appointment request has been created.");
    }

    const panel = "rounded-2xl border border-white/[0.07] bg-[#181915]";
    const titleClass = "text-sm font-bold text-white";
    const muted = "text-xs text-white/40";

    function sectionHeader(title: string, subtitle?: string) {
        return (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className={titleClass}>{title}</h2>
                    {subtitle && <p className={`mt-1 ${muted}`}>{subtitle}</p>}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-amber-400">
                        {isAdmin ? "CONTROL CENTER" : isStaff ? "WORKSHOP PORTAL" : "CUSTOMER PORTAL"}
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{heading}</h1>
                    <p className="mt-2 text-sm text-white/40">{description}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] text-white/40">
                    Demo data · Local workspace
                </span>
            </div>

            {notice && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    {notice}
                    <button onClick={() => setNotice("")} className="ml-3">✕</button>
                </div>
            )}

            {section === "overview" && (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {isAdmin && <>
                            <StatCard title="Total Appointments" value={appointments.length} note="Demo appointment records" icon={CalendarDays} />
                            <StatCard title="Registered Customers" value="128" note="Sample customer records" icon={Users} />
                            <StatCard title="Active Vehicles" value={data.vehicles.length} note="Vehicles in workspace" icon={Car} />
                            <StatCard title="Workshop Jobs" value={data.jobs.length} note="Across all job statuses" icon={Wrench} />
                        </>}
                        {isStaff && <>
                            <StatCard title="Assigned Jobs" value={data.jobs.filter((j: any) => j.assigned === "Alex Morgan").length} note="Jobs assigned to demo staff" icon={Wrench} />
                            <StatCard title="In Progress" value={data.jobs.filter((j: any) => j.status === "In Progress").length} note="Active workshop jobs" icon={Clock3} />
                            <StatCard title="Completed Jobs" value={data.jobs.filter((j: any) => j.status === "Completed").length} note="Completed demo jobs" icon={CheckCircle2} />
                            <StatCard title="My Tasks" value={data.tasks.length} note="Sample assigned tasks" icon={ClipboardListIcon} />
                        </>}
                        {isCustomer && <>
                            <StatCard title="My Vehicles" value={vehicles.length} note="Vehicles in your profile" icon={Car} />
                            <StatCard title="Appointments" value={appointments.filter((a: any) => a.customer === "John Carter").length} note="Your demo bookings" icon={CalendarDays} />
                            <StatCard title="Completed Services" value="4" note="Sample service history" icon={CheckCircle2} />
                            <StatCard title="Pending Invoices" value="1" note="Sample payment record" icon={CreditCard} />
                        </>}
                    </div>

                    <div className={panel}>
                        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">
                            <div>
                                <h2 className={titleClass}>{isCustomer ? "My Recent Appointments" : isStaff ? "Workshop Job Queue" : "Recent Appointments"}</h2>
                                <p className={`mt-1 ${muted}`}>Latest demo workspace activity</p>
                            </div>
                            <CalendarDays size={19} className="text-amber-400" />
                        </div>
                        <Table
                            columns={["id", "customer", "vehicle", "service", "date", "status"]}
                            rows={isCustomer
                                ? appointments.filter((a: any) => a.customer === "John Carter").map((a: any) => ({
                                    id: a.id, customer: a.customer, vehicle: a.vehicle, service: a.service, date: a.date, status: a.status,
                                }))
                                : appointments.slice(0, 4).map((a: any) => ({
                                    id: a.id, customer: a.customer, vehicle: a.vehicle, service: a.service, date: a.date, status: a.status,
                                }))
                            }
                        />
                    </div>
                </>
            )}

            {section === "book-service" && isCustomer && (
                <div className={`${panel} max-w-3xl p-5 sm:p-7`}>
                    {sectionHeader("Book a Service", "Create a new demo appointment request.")}
                    <form onSubmit={createBooking} className="grid gap-5 sm:grid-cols-2">
                        <label className="text-xs text-white/55">
                            Select Vehicle
                            <select value={bookingVehicle} onChange={(e) => setBookingVehicle(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#10110f] px-4 py-3 text-sm text-white outline-none">
                                {vehicles.map((v: any) => <option key={v.id}>{v.vehicle}</option>)}
                            </select>
                        </label>
                        <label className="text-xs text-white/55">
                            Service
                            <select value={bookingService} onChange={(e) => setBookingService(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#10110f] px-4 py-3 text-sm text-white outline-none">
                                {data.services.map((s: any) => <option key={s.id}>{s.name}</option>)}
                            </select>
                        </label>
                        <label className="text-xs text-white/55 sm:col-span-2">
                            Preferred Date
                            <input type="date" min={new Date().toISOString().slice(0, 10)} value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#10110f] px-4 py-3 text-sm text-white outline-none" />
                        </label>
                        <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-amber-400 sm:col-span-2">
                            <Plus size={16} /> Submit Appointment Request
                        </button>
                    </form>
                </div>
            )}

            {(section === "appointments" || section === "service-history") && (
                <div className={panel}>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-5">
                        <div>
                            {sectionHeader("Appointment Records", "Search and review appointment details.")}
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
                            <Search size={15} className="text-white/35" />
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records..." className="w-36 bg-transparent text-xs text-white outline-none placeholder:text-white/25 sm:w-48" />
                        </div>
                    </div>
                    <Table columns={["id", "customer", "vehicle", "service", "date", "status"]} rows={filteredAppointments.filter((a: any) => !isCustomer || a.customer === "John Carter")} />
                </div>
            )}

            {section === "vehicles" && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader("Vehicle Records", "Vehicle information in this demo workspace.")}</div>
                    <Table columns={["id", "customer", "vehicle", "plate", "year"]} rows={vehicles} />
                </div>
            )}

            {section === "customers" && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader("Customer Directory", "Sample customer records.")}</div>
                    <Table columns={["id", "customer", "vehicle", "service", "date"]} rows={appointments.map((a: any) => ({ id: a.id, customer: a.customer, vehicle: a.vehicle, service: a.service, date: a.date }))} />
                </div>
            )}

            {section === "staff" && isAdmin && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader("Workshop Team", "Sample team members and availability.")}</div>
                    <Table columns={["id", "name", "role", "status"]} rows={data.staff} />
                </div>
            )}

            {section === "services" && isAdmin && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader("Service Catalogue", "Demo service list and pricing.")}</div>
                    <Table columns={["id", "name", "category", "price", "duration"]} rows={data.services.map((s: any) => ({ ...s, price: money(s.price) }))} />
                </div>
            )}

            {(section === "jobs" || section === "tasks") && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader(isStaff ? "My Assigned Work" : "Workshop Jobs", "Update the status of demo work records.")}</div>
                    <div className="divide-y divide-white/[0.06]">
                        {data.jobs.map((job: any) => (
                            <div key={job.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                                <div>
                                    <p className="text-sm font-semibold text-white">{job.title}</p>
                                    <p className="mt-1 text-[11px] text-white/35">{job.id} · {job.assigned}</p>
                                    <div className="mt-2"><Status value={job.status} /></div>
                                </div>
                                {(isStaff || isAdmin) && (
                                    <select value={job.status} onChange={(e) => updateJob(job.id, e.target.value)} className="rounded-lg border border-white/10 bg-[#10110f] px-3 py-2 text-xs text-white outline-none">
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                    </select>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {section === "invoices" && (
                <div className={panel}>
                    <div className="p-5">{sectionHeader("Invoice Records", "Sample payment and invoice data.")}</div>
                    <Table columns={["invoice", "customer", "description", "amount", "status"]} rows={[
                        { invoice: "INV-1001", customer: "John Carter", description: "Full Vehicle Service", amount: money(120), status: "Completed" },
                        { invoice: "INV-1002", customer: "Sarah Mitchell", description: "Oil & Filter Change", amount: money(45), status: "Pending" },
                        { invoice: "INV-1003", customer: "Michael Brown", description: "Brake Inspection", amount: money(60), status: "Completed" },
                    ].filter((r) => !isCustomer || r.customer === "John Carter")} />
                </div>
            )}

            {section === "reports" && isAdmin && (
                <div className="grid gap-4 md:grid-cols-2">
                    <div className={`${panel} p-6`}>
                        <h2 className={titleClass}>Appointment Summary</h2>
                        <p className="mt-3 text-3xl font-bold text-white">{appointments.length}</p>
                        <p className={`mt-1 ${muted}`}>Appointments in the local demo store</p>
                    </div>
                    <div className={`${panel} p-6`}>
                        <h2 className={titleClass}>Job Completion</h2>
                        <p className="mt-3 text-3xl font-bold text-white">{data.jobs.filter((j: any) => j.status === "Completed").length}/{data.jobs.length}</p>
                        <p className={`mt-1 ${muted}`}>Completed sample workshop jobs</p>
                    </div>
                </div>
            )}

            {section === "attendance" && isStaff && (
                <div className={`${panel} p-6`}>
                    {sectionHeader("Attendance Overview", "Illustrative attendance data for the demo staff account.")}
                    <div className="grid gap-4 sm:grid-cols-3">
                        <StatCard title="Present Days" value="22" note="Sample monthly record" icon={CheckCircle2} />
                        <StatCard title="Working Hours" value="176h" note="Illustrative total" icon={Clock3} />
                        <StatCard title="Attendance Rate" value="96%" note="Demo figure" icon={Activity} />
                    </div>
                </div>
            )}

            {section === "profile" && (
                <div className={`${panel} max-w-2xl p-6`}>
                    {sectionHeader("Account Profile", "Demo account information.")}
                    <div className="space-y-4">
                        <div><p className={muted}>Account type</p><p className="mt-1 text-sm capitalize text-white">{role}</p></div>
                        <div><p className={muted}>Workspace</p><p className="mt-1 text-sm text-white">AutoCare Demo</p></div>
                        <div><p className={muted}>Storage</p><p className="mt-1 text-sm text-white">Browser LocalStorage</p></div>
                    </div>
                </div>
            )}

            {section === "settings" && isAdmin && (
                <div className={`${panel} max-w-2xl p-6`}>
                    {sectionHeader("Workspace Settings", "Local prototype settings.")}
                    <p className="text-sm leading-6 text-white/45">
                        This is a frontend-only demonstration. Workspace records are stored in this browser using LocalStorage. Clearing browser site data will reset the demo records.
                    </p>
                </div>
            )}

            {section === "profile" && isCustomer && (
                <div className={`${panel} p-6`}>
                    {sectionHeader("Customer Account", "Your demo customer profile and account details.")}
                    <p className="text-sm text-white/45">You can view your saved account details in this local prototype.</p>
                </div>
            )}

            {!pageInfo[section] && section !== "overview" && (
                <div className={`${panel} p-10 text-center`}>
                    <Package size={30} className="mx-auto text-white/25" />
                    <h2 className="mt-4 text-base font-bold text-white">Page not available</h2>
                    <p className="mt-2 text-xs text-white/40">This section is not configured for this account role.</p>
                </div>
            )}
        </div>
    );
}

function ClipboardListIcon(props: any) {
    return <FileText {...props} />;
}
