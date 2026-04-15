import Link from "next/link";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  USERS,
  effectiveRolesForUser,
  GROUPS,
  getGroupById,
} from "@/lib/data/rbac";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function userStatusVariant(
  s: (typeof USERS)[number]["status"],
): "active" | "disabled" | "pending" {
  if (s === "active") return "active";
  if (s === "pending") return "pending";
  return "disabled";
}

export default function UsersPage() {
  return (
    <>
      <DashboardTopBar
        title="Users"
        subtitle="Bank-scoped identities; assign groups and direct roles"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Access control / <span className="text-gray-700">Users</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            Principle of least privilege: traders get execution roles, not user admin.
          </p>
          <button
            type="button"
            className="rounded-md bg-indigo-700 px-4 py-2 text-sm text-white hover:bg-indigo-800"
          >
            Invite user
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">User</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">MFA</th>
                <th className="px-4 py-3 text-left font-medium">Groups</th>
                <th className="px-4 py-3 text-left font-medium">Effective roles</th>
                <th className="px-4 py-3 text-left font-medium">Last login</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {USERS.map((u) => {
                const roles = effectiveRolesForUser(u);
                const groups = u.groupIds
                  .map((id) => getGroupById(id)?.name)
                  .filter(Boolean)
                  .join(", ");
                return (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">{u.displayName}</p>
                      <p className="text-xs font-mono text-gray-500">{u.email}</p>
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge variant={userStatusVariant(u.status)}>
                        {u.status}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-4">{u.mfaEnabled ? "On" : "Off"}</td>
                    <td className="max-w-[200px] px-4 py-4 text-gray-600">
                      {groups || "—"}
                    </td>
                    <td className="max-w-xs px-4 py-4 text-gray-600">
                      {roles.map((r) => r.name).join(", ") || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {formatTime(u.lastLoginAt)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/access/users/${u.id}`}
                        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          {GROUPS.length} groups defined · Super admin credentials should live in PAM (
          <span className="font-mono">design note</span>).
        </p>
      </PageContainer>
    </>
  );
}
