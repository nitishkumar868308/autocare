import DashboardPage from "@/components/dashboard/dashboard-page";

export default async function AdminSection({
    params,
}: {
    params: Promise<{ section: string }>;
}) {
    const { section } = await params;
    return <DashboardPage role="admin" section={section} />;
}