"use client";

import { useState } from "react";
import {
    ArrowRight,
    CalendarDays,
    CarFront,
    CheckCircle2,
    Clock3,
    LoaderCircle,
    ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import { useDemoData } from "@/providers/demo-data-provider";
import { generateId } from "@/lib/utils";

export function BookingSection() {
    const { data, addRecord, isReady } = useDemoData();

    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState<string | null>(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        registration: "",
        brand: "",
        model: "",
        year: "",
        service: "",
        date: "",
        time: "09:00 AM",
        notes: "",
    });

    const activeServices = data.services.filter(
        (service) => service.status === "active"
    );

    const today = new Date().toLocaleDateString("en-CA");

    function updateField(
        field: keyof typeof form,
        value: string
    ) {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isReady || loading) return;

        if (!form.service) {
            toast.error("Please select a service.");
            return;
        }

        setLoading(true);

        try {
            const bookingId = generateId("booking");
            const customerId = generateId("customer");
            const vehicleId = generateId("vehicle");
            const reference = `GAR-${new Date().getFullYear()}-${Date.now()
                .toString()
                .slice(-6)}`;

            const existingCustomer = data.customers.find(
                (customer) =>
                    String(customer.email).toLowerCase() ===
                    form.email.trim().toLowerCase()
            );

            const finalCustomerId = existingCustomer
                ? String(existingCustomer.id)
                : customerId;

            if (!existingCustomer) {
                addRecord("customers", {
                    id: customerId,
                    name: form.name.trim(),
                    email: form.email.trim().toLowerCase(),
                    phone: form.phone.trim(),
                    status: "active",
                    totalBookings: 1,
                });
            } else {
                const currentCount = Number(
                    existingCustomer.totalBookings ?? 0
                );

                addRecord("notifications", {
                    id: generateId("notification"),
                    userId: finalCustomerId,
                    title: "New Booking Received",
                    message: `Your booking ${reference} has been received.`,
                    read: false,
                    date: today,
                });
            }

            addRecord("vehicles", {
                id: vehicleId,
                customerId: finalCustomerId,
                registration: form.registration.trim().toUpperCase(),
                brand: form.brand.trim(),
                model: form.model.trim(),
                year: Number(form.year),
                mileage: 0,
                status: "Available",
            });

            const selectedService = activeServices.find(
                (service) => service.id === form.service
            );

            addRecord("bookings", {
                id: bookingId,
                reference,
                customerId: finalCustomerId,
                vehicleId,
                service: selectedService?.name ?? "Vehicle Service",
                serviceId: form.service,
                date: form.date,
                time: form.time,
                status: "pending",
                amount: 0,
                quotationRequired: true,
                notes: form.notes.trim(),
                source: "public_website",
                createdAt: new Date().toISOString(),
            });

            addRecord("notifications", {
                id: generateId("notification"),
                userId: finalCustomerId,
                title: "Booking Received",
                message: `Your booking ${reference} has been received and is awaiting confirmation.`,
                read: false,
                date: today,
            });

            setSubmitted(reference);

            toast.success("Your demo booking has been submitted!");
        } catch (error) {
            console.error("Booking submission failed:", error);
            toast.error("Unable to submit booking. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (submitted) {
        return (
            <section id="booking" className="booking-section">
                <div className="booking-success">
                    <div className="booking-success-icon">
                        <CheckCircle2 size={44} />
                    </div>

                    <p className="eyebrow">REQUEST RECEIVED</p>

                    <h2>Your service request is in.</h2>

                    <p>
                        Your vehicle service booking has been saved in the
                        demonstration platform.
                    </p>

                    <div className="booking-reference">
                        <span>BOOKING REFERENCE</span>
                        <strong>{submitted}</strong>
                    </div>

                    <button
                        type="button"
                        className="booking-submit"
                        onClick={() => {
                            setSubmitted(null);
                            setForm({
                                name: "",
                                email: "",
                                phone: "",
                                registration: "",
                                brand: "",
                                model: "",
                                year: "",
                                service: "",
                                date: "",
                                time: "09:00 AM",
                                notes: "",
                            });
                        }}
                    >
                        Create Another Booking <ArrowRight size={17} />
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section id="booking" className="booking-section">
            <div className="booking-container">
                <div className="booking-intro">
                    <p className="eyebrow">BOOK YOUR APPOINTMENT</p>

                    <h2>
                        Your next service
                        <br />
                        starts <span>right here.</span>
                    </h2>

                    <p className="booking-description">
                        Tell us about your vehicle and the service you need.
                        Submit a request and your appointment can be reviewed
                        through the management dashboard.
                    </p>

                    <div className="booking-benefits">
                        <div>
                            <CalendarDays size={20} />
                            <span>Choose your preferred date</span>
                        </div>

                        <div>
                            <CarFront size={20} />
                            <span>Register your vehicle details</span>
                        </div>

                        <div>
                            <ShieldCheck size={20} />
                            <span>Review your service request</span>
                        </div>
                    </div>

                    <div className="booking-image">
                        <div className="booking-image-overlay">
                            <span>BUILT AROUND YOUR VEHICLE</span>
                            <strong>Care that goes beyond the ordinary.</strong>
                        </div>
                    </div>
                </div>

                <div className="booking-form-card">
                    <div className="booking-form-heading">
                        <div>
                            <span>NEW APPOINTMENT</span>
                            <h3>Service Request</h3>
                        </div>

                        <div className="booking-form-icon">
                            <CalendarDays size={23} />
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-section-title">
                            <span>01</span> Personal Information
                        </div>

                        <div className="booking-form-grid">
                            <label className="booking-field">
                                Full Name
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) => updateField("name", e.target.value)}
                                    placeholder="Enter your full name"
                                />
                            </label>

                            <label className="booking-field">
                                Phone Number
                                <input
                                    required
                                    value={form.phone}
                                    onChange={(e) => updateField("phone", e.target.value)}
                                    placeholder="+254..."
                                />
                            </label>

                            <label className="booking-field full">
                                Email Address
                                <input
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => updateField("email", e.target.value)}
                                    placeholder="you@example.com"
                                />
                            </label>
                        </div>

                        <div className="form-section-title">
                            <span>02</span> Vehicle Information
                        </div>

                        <div className="booking-form-grid">
                            <label className="booking-field">
                                Registration Number
                                <input
                                    required
                                    value={form.registration}
                                    onChange={(e) =>
                                        updateField("registration", e.target.value)
                                    }
                                    placeholder="e.g. KDA 245X"
                                />
                            </label>

                            <label className="booking-field">
                                Vehicle Brand
                                <input
                                    required
                                    value={form.brand}
                                    onChange={(e) => updateField("brand", e.target.value)}
                                    placeholder="Toyota"
                                />
                            </label>

                            <label className="booking-field">
                                Model
                                <input
                                    required
                                    value={form.model}
                                    onChange={(e) => updateField("model", e.target.value)}
                                    placeholder="Land Cruiser"
                                />
                            </label>

                            <label className="booking-field">
                                Manufacturing Year
                                <input
                                    required
                                    type="number"
                                    min="1950"
                                    max={new Date().getFullYear() + 1}
                                    value={form.year}
                                    onChange={(e) => updateField("year", e.target.value)}
                                    placeholder="2023"
                                />
                            </label>
                        </div>

                        <div className="form-section-title">
                            <span>03</span> Service Details
                        </div>

                        <div className="booking-form-grid">
                            <label className="booking-field full">
                                Select Service
                                <select
                                    required
                                    value={form.service}
                                    onChange={(e) => updateField("service", e.target.value)}
                                >
                                    <option value="">Choose a service</option>
                                    {activeServices.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="booking-field">
                                Preferred Date
                                <input
                                    required
                                    type="date"
                                    min={today}
                                    value={form.date}
                                    onChange={(e) => updateField("date", e.target.value)}
                                />
                            </label>

                            <label className="booking-field">
                                Preferred Time
                                <select
                                    value={form.time}
                                    onChange={(e) => updateField("time", e.target.value)}
                                >
                                    <option>09:00 AM</option>
                                    <option>10:00 AM</option>
                                    <option>11:00 AM</option>
                                    <option>12:00 PM</option>
                                    <option>02:00 PM</option>
                                    <option>03:00 PM</option>
                                    <option>04:00 PM</option>
                                </select>
                            </label>

                            <label className="booking-field full">
                                Describe Your Vehicle Problem
                                <textarea
                                    rows={4}
                                    value={form.notes}
                                    onChange={(e) => updateField("notes", e.target.value)}
                                    placeholder="Tell us about any issue or service requirement..."
                                />
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !isReady}
                            className="booking-submit"
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={19} />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Submit Service Request
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                        <p className="booking-form-note">
                            <ShieldCheck size={15} />
                            Demonstration booking. No payment is collected.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}