import User_page from "./User_page";
import { AuthProvider } from "../context/authcontext";
import ProtectedRoute from "../ProtectedRoutes";


export default function UserPage() {
  return (
    <AuthProvider>
          <ProtectedRoute requiredRole="buy">
            <User_page />
          </ProtectedRoute>
        </AuthProvider>
  );
}