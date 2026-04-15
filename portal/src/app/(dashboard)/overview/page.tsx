import Link from "next/link";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  AUDIT_EVENTS,
  USERS,
  ROLES,
  countWriteEndpointsForRole,
} from "@/lib/data/rbac";

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function OverviewPage() {
  const rbacChanges = AUDIT_EVENTS.filter(
    (e) =>
      e.action.startsWith("role.") ||
      e.action.startsWith("user.") ||
      e.action.startsWith("apikey."),
  ).length;
  const authDenials = AUDIT_EVENTS.filter((e) => e.action === "auth.deny").length;
  const activeUsers = USERS.filter((u) => u.status === "active").length;

  return (
    <>
      <DashboardTopBar
        title="Overview"
        subtitle="Risk-focused snapshot for bank node operators"
        badge="Environment: design / mock"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Bank node · RBAC console ·{" "}
          <span className="font-mono text-xs text-gray-600">vnode-prod-01</span>
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Active users
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{activeUsers}</p>
            <p className="mt-1 text-xs text-gray-500">Across all groups</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              IAM events (sample)
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{rbacChanges}</p>
            <p className="mt-1 text-xs text-gray-500">Grants, keys, user status</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Write denials (sample)
            </p>
            <p className="mt-2 text-2xl font-semibold text-amber-700">{authDenials}</p>
            <p className="mt-1 text-xs text-gray-500">Missing role on endpoint</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Node health
            </p>
            <p className="mt-2 flex items-center gap-2">
              <StatusBadge variant="active">Healthy</StatusBadge>
            </p>
            <p className="mt-1 text-xs text-gray-500">Last heartbeat 12s ago</p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Recent RBAC & security</h2>
              <Link
                href="/audit"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                View all
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <ul className="divide-y divide-gray-100">
                {AUDIT_EVENTS.slice(0, 5).map((e) => (
                  <li key={e.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm text-gray-900">{e.action}</p>
                        <p className="text-xs text-gray-500">{e.detail}</p>
                        <p className="mt-1 text-xs text-gray-400">
                          {e.actor} · {formatTime(e.at)}
                        </p>
                      </div>
                      <StatusBadge
                        variant={
                          e.severity === "critical"
                            ? "error"
                            : e.severity === "warning"
                              ? "warning"
                              : "neutral"
                        }
                      >
                        {e.severity}
                      </StatusBadge>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Roles with write paths</h2>
              <Link
                href="/access/roles"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Manage roles
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-100 text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Role</th>
                    <th className="px-4 py-3 text-left font-medium">Write endpoints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {ROLES.map((r) => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{r.name}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {countWriteEndpointsForRole(r)} allowed
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </PageContainer>
    </>
  );
}
