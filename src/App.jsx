import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import InviteAdmin from "./pages/invitations/InviteAdmin";
import ShortUrlList from "./pages/shortUrls/ShortUrlList";
import CreateShortUrl from "./pages/shortUrls/CreateShortUrl";
import InviteCompanyUser from "./pages/invitations/InviteCompanyUser";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

            <Route
              path="/invite-admin"
              element={
                <RoleProtectedRoute allowedRoles={["super_admin"]}>
                  <InviteAdmin />
                </RoleProtectedRoute>
              }
            />

            <Route path="/short-urls" element={<ShortUrlList />} />

            <Route
              path="/short-urls/create"
              element={
                <RoleProtectedRoute allowedRoles={["admin", "member"]}>
                  <CreateShortUrl />
                </RoleProtectedRoute>
              }
            />

            <Route
              path="/invite-company-user"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <InviteCompanyUser />
                </RoleProtectedRoute>
              }
            />
        </Route>
        

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;