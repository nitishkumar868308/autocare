import DashboardPage from "@/components/dashboard/dashboard-page";

export default async function ClientSection({
    params,
}: {
    params: Promise<{ section: string }>;
}) {
    const { section } = await params;
    return <DashboardPage role="customer" section={section} />;
}