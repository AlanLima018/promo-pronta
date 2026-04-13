import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { AdminLogin } from "@/components/admin/admin-login";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function AdminPage() {
  const isAuthenticated = await isAdminAuthenticated();
  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />;
}
