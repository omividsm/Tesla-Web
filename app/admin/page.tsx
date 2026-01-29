import { AuthProvider } from "../context/authcontext";
import ProtectedRoute from "../ProtectedRoutes";
import TeslaAdminDashboard from "./Admin_page";

export default function AdminPage() {
  return (
    <AuthProvider>
      <ProtectedRoute requiredRole="sell">
        <TeslaAdminDashboard />
      </ProtectedRoute>
    </AuthProvider>
  );
}
