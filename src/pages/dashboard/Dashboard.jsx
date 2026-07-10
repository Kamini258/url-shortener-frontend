import { useEffect, useState } from "react";
import {
  Building2,
  Link2,
  LoaderCircle,
  MousePointerClick,
  Users,
  PlusCircle,
  UserPlus,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentUrls, setRecentUrls] = useState([]);

  const user = JSON.parse(localStorage.getItem("auth_user"));
  const role = user?.role?.slug;

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/dashboard");
        setStats(response.data.data || {});
        const shortUrlResponse = await api.get("/short-urls");

        setRecentUrls((shortUrlResponse.data.data || []).slice(0, 5));
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Unable to load dashboard statistics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const getCards = () => {
    if (role === "super_admin") {
      return [
        {
          title: "Total Companies",
          value: stats.total_companies ?? 0,
          icon: Building2,
        },
        {
          title: "Total Admins",
          value: stats.total_admins ?? 0,
          icon: Users,
        },
        {
          title: "Total Short URLs",
          value: stats.total_short_urls ?? 0,
          icon: Link2,
        },
        {
          title: "Total Clicks",
          value: stats.total_clicks ?? 0,
          icon: MousePointerClick,
        },
      ];
    }

    if (role === "admin") {
      return [
        {
          title: "Company Users",
          value: stats.total_company_users ?? 0,
          icon: Users,
        },
        {
          title: "Total Short URLs",
          value: stats.total_short_urls ?? 0,
          icon: Link2,
        },
        {
          title: "Total Clicks",
          value: stats.total_clicks ?? 0,
          icon: MousePointerClick,
        },
      ];
    }

    return [
      {
        title: "My Short URLs",
        value: stats.total_short_urls ?? 0,
        icon: Link2,
      },
      {
        title: "Total Clicks",
        value: stats.total_clicks ?? 0,
        icon: MousePointerClick,
      },
    ];
  };

  const cards = getCards();

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <div className="text-center">
          <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-indigo-600" />

          <p className="mt-3 text-sm text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const getQuickActions = () => {
    if (role === "super_admin") {
      return [
        {
          title: "Invite Admin",
          description: "Create a new company and its first admin.",
          to: "/invite-admin",
          icon: UserPlus,
        },
        {
          title: "View Short URLs",
          description: "View all short URLs across companies.",
          to: "/short-urls",
          icon: Link2,
        },
      ];
    }

    if (role === "admin") {
      return [
        {
          title: "Create Short URL",
          description: "Generate a new short link.",
          to: "/short-urls/create",
          icon: PlusCircle,
        },
        {
          title: "Invite User",
          description: "Add an Admin or Member to your company.",
          to: "/invite-company-user",
          icon: UserPlus,
        },
      ];
    }

    return [
      {
        title: "Create Short URL",
        description: "Generate a new short link.",
        to: "/short-urls/create",
        icon: PlusCircle,
      },
      {
        title: "My Short URLs",
        description: "View the links you have created.",
        to: "/short-urls",
        icon: Link2,
      },
    ];
  };

  const quickActions = getQuickActions();

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.name}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Here is an overview of your URL management activity.
        </p>
      </div>

      <div
        className={`grid gap-5 ${
          cards.length === 4
            ? "sm:grid-cols-2 xl:grid-cols-4"
            : "sm:grid-cols-2 xl:grid-cols-3"
        }`}
      >
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <p className="mt-3 text-3xl font-bold text-slate-900">
                    {card.value}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 grid gap-7 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Common actions for your account.
          </p>

          <div className="mt-5 space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.to}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-800">
                      {action.title}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {action.description}
                    </p>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Short URLs
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest visible short links.
              </p>
            </div>

            <Link
              to="/short-urls"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              View all
            </Link>
          </div>

          <div className="mt-5">
            {recentUrls.length === 0 ? (
              <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
                <Link2 className="mx-auto h-7 w-7 text-slate-300" />

                <p className="mt-3 text-sm text-slate-500">
                  No short URLs found.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentUrls.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                      <Link2 className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-indigo-600">
                        {item.short_url}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {item.original_url}
                      </p>
                    </div>

                    <a
                      href={item.short_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                      title="Open short URL"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Account Overview
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Logged in as
            </p>

            <p className="mt-2 font-semibold text-slate-800">{user?.name}</p>

            <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Role
            </p>

            <p className="mt-2 font-semibold capitalize text-slate-800">
              {user?.role?.name || role?.replaceAll("_", " ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
