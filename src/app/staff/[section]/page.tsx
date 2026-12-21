import DashboardPage from "@/components/dashboard/dashboard-page";

export default async function StaffSection({
    params,
}: {
    params: Promise<{ section: string }>;
}) {
    const { section } = await params;
    return <DashboardPage role="staff" section={section} />;
}