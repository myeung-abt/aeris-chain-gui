import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  getUserById,
  effectiveRolesForUser,
  getGroupById,
  ENDPOINTS,
  countWriteEndpointsForRole,
} from "@/lib/data/rbac";

type Props = { params: Promise<{ id: string }> };

export default async function UserDetailPage({ params }: Props) {
  const { id } = await params;
  const user = getUserById(id);
  if (!user) notFound();

  const roles = effectiveRolesForUser(user);
  const denied = user.denyEndpointIds
    .map((eid) => ENDPOINTS.find((e) => e.id === eid))
    .filter(Boolean);

  const writeTotal = new Set(
    roles.flatMap((r) =>
      r.endpointIds.filter((epId) => {
        const ep = ENDPOINTS.find((e) => e.id === epId);
        return ep?.access === "write";
      }),
    ),
  ).size;

  return (
    <>
      <DashboardTopBar
        title={user.displayName}
        subtitle={user.email}
        badge={
          user.status === "active"
            ? "Active"
            : user.status === "pending"
              ? "Pending"
              : "Disabled"
        }
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          <Link href="/access/users" className="text-indigo-600 hover:text-indigo-700">
            Users
          </Link>{" "}
          / <span className="text-gray-700">{user.displayName}</span>
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 lg:col-span-1">
            <h2 className="text-sm font-semibold text-gray-900">Account</h2>
            <dl className="mt-4 space-y-3 text-sm text-gray-700">
              <div>
                <dt className="font-medium text-gray-900">Status</dt>
                <dd className="mt-1">
                  <StatusBadge
                    variant={
                      user.status === "active"
                        ? "active"
                        : user.status === "pending"
                          ? "pending"
                          : "disabled"
                    }
                  >
                    {user.status}
                  </StatusBadge>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-gray-900">MFA</dt>
                <dd className="mt-1">{user.mfaEnabled ? "Enabled" : "Not enabled"}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-900">Write endpoints (effective)</dt>
                <dd className="mt-1 font-mono text-xs text-gray-600">{writeTotal} paths</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 lg:col-span-2">
            <h2 className="text-sm font-semibold text-gray-900">Group membership</h2>
            <ul className="mt-3 divide-y divide-gray-100">
              {user.groupIds.length === 0 ? (
                <li className="py-2 text-sm text-gray-500">No groups — direct roles only</li>
              ) : (
                user.groupIds.map((gid) => {
                  const g = getGroupById(gid);
                  if (!g) return null;
                  return (
                    <li key={gid} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{g.name}</p>
                        <p className="text-xs text-gray-500">
                          Inherits:{" "}
                          {g.inheritedRoleIds
                            .map((rid) => roles.find((r) => r.id === rid)?.name)
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      </div>
                      <Link
                        href="/access/groups"
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                      >
                        View groups
                      </Link>
                    </li>
                  );
                })
              )}
            </ul>

            <h2 className="mt-8 text-sm font-semibold text-gray-900">Direct roles</h2>
            <ul className="mt-2 space-y-2">
              {user.directRoleIds.length === 0 ? (
                <li className="text-sm text-gray-500">None</li>
              ) : (
                user.directRoleIds.map((rid) => {
                  const r = roles.find((x) => x.id === rid);
                  if (!r) return null;
                  return (
                    <li
                      key={rid}
                      className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2"
                    >
                      <span className="text-sm font-medium text-gray-900">{r.name}</span>
                      <span className="text-xs text-gray-500">
                        {countWriteEndpointsForRole(r)} writes
                      </span>
                    </li>
                  );
                })
              )}
            </ul>

            <h2 className="mt-8 text-sm font-semibold text-gray-900">Deny overrides</h2>
            <p className="mt-1 text-xs text-gray-500">
              Deny wins over allow for the same endpoint (fine-grained control).
            </p>
            {denied.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">No explicit denies</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {denied.map((ep) =>
                  ep ? (
                    <li
                      key={ep.id}
                      className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-800"
                    >
                      <span className="font-mono text-xs">{ep.method}</span> {ep.path}
                    </li>
                  ) : null,
                )}
              </ul>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
