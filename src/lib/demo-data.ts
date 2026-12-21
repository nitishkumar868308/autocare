import type { DemoDatabase, DemoSession } from "@/types";

export const STORAGE_KEYS = {
    DATABASE: "garage_demo_database",
    SESSION: "garage_demo_session",
    INITIALIZED: "garage_demo_initialized",
};

export const DEMO_ACCOUNTS: DemoSession[] = [
    {
        userId: "admin-001",
        name: "Daniel Carter",
        email: "admin@autocare.demo",
        role: "admin",
    },
    {
        userId: "staff-001",
        name: "James Wilson",
        email: "staff@autocare.demo",
        role: "staff",
    },
    {
        userId: "client-001",
        name: "Michael Anderson",
        email: "client@autocare.demo",
        role: "client",
    },
];

export const INITIAL_DEMO_DATA: DemoDatabase = {
    customers: [
        {
            id: "customer-001",
            name: "Michael Anderson",
            email: "michael@example.com",
            phone: "+254 712 345 678",
            status: "active",
            totalBookings: 8,
        },
        {
            id: "customer-002",
            name: "Sarah Johnson",
            email: "sarah@example.com",
            phone: "+254 723 456 789",
            status: "active",
            totalBookings: 5,
        },
        {
            id: "customer-003",
            name: "David Mwangi",
            email: "david@example.com",
            phone: "+254 734 567 890",
            status: "active",
            totalBookings: 3,
        },
    ],

    staff: [
        {
            id: "staff-001",
            name: "James Wilson",
            role: "Workshop Manager",
            email: "staff@autocare.demo",
            status: "active",
            jobsCompleted: 124,
        },
        {
            id: "staff-002",
            name: "Robert Smith",
            role: "Senior Technician",
            email: "robert@autocare.demo",
            status: "active",
            jobsCompleted: 86,
        },
        {
            id: "staff-003",
            name: "Peter Kamau",
            role: "Auto Electrician",
            email: "peter@autocare.demo",
            status: "active",
            jobsCompleted: 64,
        },
    ],

    vehicles: [
        {
            id: "vehicle-001",
            customerId: "customer-001",
            registration: "KDA 245X",
            brand: "Toyota",
            model: "Land Cruiser Prado",
            year: 2022,
            fuel: "Diesel",
            mileage: 45200,
            status: "In Service",
        },
        {
            id: "vehicle-002",
            customerId: "customer-002",
            registration: "KCB 891M",
            brand: "Mercedes-Benz",
            model: "C-Class",
            year: 2023,
            fuel: "Petrol",
            mileage: 21800,
            status: "Available",
        },
        {
            id: "vehicle-003",
            customerId: "customer-003",
            registration: "KDD 672P",
            brand: "Toyota",
            model: "Hilux",
            year: 2021,
            fuel: "Diesel",
            mileage: 67400,
            status: "Available",
        },
    ],

    services: [
        {
            id: "service-001",
            name: "General Car Servicing",
            category: "Maintenance",
            duration: "2-3 Hours",
            price: 8500,
            status: "active",
        },
        {
            id: "service-002",
            name: "Engine Diagnostics",
            category: "Diagnostics",
            duration: "1 Hour",
            price: 3500,
            status: "active",
        },
        {
            id: "service-003",
            name: "Brake Inspection",
            category: "Repair",
            duration: "1-2 Hours",
            price: 2500,
            status: "active",
        },
        {
            id: "service-004",
            name: "AC Repair",
            category: "Repair",
            duration: "2 Hours",
            price: 5000,
            status: "active",
        },
        {
            id: "service-005",
            name: "Wheel Alignment",
            category: "Maintenance",
            duration: "45 Minutes",
            price: 3000,
            status: "active",
        },
    ],

    bookings: [
        {
            id: "booking-001",
            reference: "GAR-2026-001",
            customerId: "customer-001",
            vehicleId: "vehicle-001",
            service: "General Car Servicing",
            date: "2026-12-22",
            time: "10:00 AM",
            status: "in_progress",
            amount: 8500,
        },
        {
            id: "booking-002",
            reference: "GAR-2026-002",
            customerId: "customer-002",
            vehicleId: "vehicle-002",
            service: "Engine Diagnostics",
            date: "2026-12-23",
            time: "11:30 AM",
            status: "confirmed",
            amount: 3500,
        },
        {
            id: "booking-003",
            reference: "GAR-2026-003",
            customerId: "customer-003",
            vehicleId: "vehicle-003",
            service: "Brake Inspection",
            date: "2026-12-24",
            time: "09:00 AM",
            status: "pending",
            amount: 2500,
        },
    ],

    jobCards: [
        {
            id: "job-001",
            jobNumber: "JOB-001",
            bookingId: "booking-001",
            technicianId: "staff-002",
            title: "General Vehicle Service",
            priority: "high",
            status: "in_progress",
        },
        {
            id: "job-002",
            jobNumber: "JOB-002",
            bookingId: "booking-002",
            technicianId: "staff-003",
            title: "Engine Diagnostics",
            priority: "normal",
            status: "assigned",
        },
    ],

    inventory: [
        {
            id: "part-001",
            name: "Engine Oil 5W-30",
            sku: "OIL-530",
            category: "Lubricants",
            quantity: 42,
            minimumStock: 15,
            purchasePrice: 1200,
            sellingPrice: 1600,
        },
        {
            id: "part-002",
            name: "Oil Filter",
            sku: "FLT-001",
            category: "Filters",
            quantity: 8,
            minimumStock: 20,
            purchasePrice: 450,
            sellingPrice: 650,
        },
        {
            id: "part-003",
            name: "Brake Pads",
            sku: "BRK-001",
            category: "Brakes",
            quantity: 26,
            minimumStock: 10,
            purchasePrice: 2400,
            sellingPrice: 3200,
        },
    ],

    invoices: [
        {
            id: "invoice-001",
            invoiceNumber: "INV-001",
            customerId: "customer-001",
            bookingId: "booking-001",
            amount: 8500,
            paidAmount: 4000,
            status: "partially_paid",
        },
        {
            id: "invoice-002",
            invoiceNumber: "INV-002",
            customerId: "customer-002",
            bookingId: "booking-002",
            amount: 3500,
            paidAmount: 0,
            status: "unpaid",
        },
    ],

    notifications: [
        {
            id: "notification-001",
            userId: "client-001",
            title: "Vehicle Inspection",
            message: "Your vehicle inspection has been scheduled.",
            read: false,
            date: "2026-12-21",
        },
    ],

    quotations: [
        {
            id: "quotation-001",
            quotationNumber: "QUO-001",
            bookingId: "booking-001",
            customerId: "customer-001",
            amount: 8500,
            status: "approved",
        },
    ],

    suppliers: [
        {
            id: "supplier-001",
            name: "Auto Parts Wholesale",
            contact: "+254 711 222 333",
            status: "active",
        },
    ],

    testimonials: [],
    gallery: [],
    faqs: [],
};