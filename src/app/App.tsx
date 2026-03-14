import { createBrowserRouter, RouterProvider } from "react-router";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { LoginPage } from "./components/LoginPage";
import { ProviderLayout } from "./components/provider/ProviderLayout";
import { PatientLayout } from "./components/patient/PatientLayout";
import { PharmacyLayout } from "./components/pharmacy/PharmacyLayout";
import { AdminLayout } from "./components/admin/AdminLayout";
import { LandingPage } from "./components/landing/LandingPage";

function AppContent() {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated || !currentUser) {
    return <LoginPage />;
  }

  switch (currentUser.role) {
    case "provider":
      return <ProviderLayout />;
    case "patient":
      return <PatientLayout />;
    case "pharmacy":
      return <PharmacyLayout />;
    case "admin":
      return <AdminLayout />;
    default:
      return <LoginPage />;
  }
}

function PlatformPage() {
  return (
    <DataProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </DataProvider>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/app",
    Component: PlatformPage,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}