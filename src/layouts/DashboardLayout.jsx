import { useState } from "react";
import {
  Link2,
  LayoutDashboard,
  LogOut,
  LoaderCircle,
  UserPlus,
  List,
  PlusCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function DashboardLayout() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const user = JSON.parse(localStorage.getItem("auth_user"));

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await api.post("/logout");

      toast.success("Logged out successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Logout request failed. You have been signed out locally.",
      );
    } finally {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");

      setLoggingOut(false);
      navigate("/login", { replace: true });
    }
  };

  const canCreateShortUrl = ["admin", "member"].includes(user?.role?.slug);

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
            <Link2 className="h-5 w-5 text-white" />
          </div>

          <span className="font-bold text-slate-900">URL Shortener</span>
        </div>

        <nav className="space-y-2 p-4">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </NavLink>
          <NavLink
            to="/short-urls"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <List className="h-5 w-5" />
            Short URLs
          </NavLink>

          {user?.role?.slug === "super_admin" && (
            <NavLink
              to="/invite-admin"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <UserPlus className="h-5 w-5" />
              Invite Admin
            </NavLink>
          )}

          {canCreateShortUrl && (
            <NavLink
              to="/short-urls/create"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <PlusCircle className="h-5 w-5" />
              Create Short URL
            </NavLink>
          )}

          {user?.role?.slug === "admin" && (
            <NavLink
              to="/invite-company-user"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <UserPlus className="h-5 w-5" />
              Invite User
            </NavLink>
          )}
        </nav>
      </aside>

      <div className="ml-64">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div>
            <h2 className="font-semibold text-slate-900">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name}
              </p>

              <p className="text-xs capitalize text-slate-500">
                {user?.role?.name || user?.role?.slug}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-60"
              title="Logout"
            >
              {loggingOut ? (
                <LoaderCircle className="h-5 w-5 animate-spin" />
              ) : (
                <LogOut className="h-5 w-5" />
              )}
            </button>
          </div>
        </header>

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
