import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardCards from "../components/dashboard/DashboardCards";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Welcome, {user?.name} 👋
        </h1>

        <p className="mt-2 text-gray-600">
          {user?.email}
        </p>
      </div>

      <DashboardCards />
    </DashboardLayout>
  );
}