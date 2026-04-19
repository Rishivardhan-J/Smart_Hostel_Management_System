import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import StudentDashboard from "../pages/Dashboard/StudentDashboard";
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import ComplaintsPage from "../pages/Complaints/ComplaintsPage";
import LeavePage from "../pages/Leave/LeavePage";
import MessReviewPage from "../pages/Mess/MessReviewPage";
import SettingsPage from "../pages/Settings/SettingsPage";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const Router = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="leave" element={<LeavePage />} />
        <Route path="mess" element={<MessReviewPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default Router;

