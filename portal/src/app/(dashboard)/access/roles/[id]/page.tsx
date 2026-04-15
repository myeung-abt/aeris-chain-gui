import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  getRoleById,
  ENDPOINTS,
  countWriteEndpointsForRole,
} from "@/lib/data/rbac";

type Props = { params: Promise<{ id: string }> };

export default async function RoleDetailPage({ params }: Props) {
  const { id } = await params;
  const role = getRoleById(id);
  if (!role) notFound();

  const writes = countWriteEndpointsForRole(role);

  return (
    <>
      <DashboardTopBar
        title={role.name}
        subtitle={role.description}
        badge={role.isSystem ? "System role" : "Custom role"}
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          <Link href="/access/roles" className="text-indigo-600 hover:text-indigo-700">
            Roles
          </Link>{" "}
          / <span className="font-mono text-gray-700">{role.name}</span>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <StatusBadge variant={writes > 0 ? "warning" : "neutral"}>
            {writes} write {writes === 1 ? "endpoint" : "endpoints"}
          </StatusBadge>
          <StatusBadge variant="neutral">
            {role.endpointIds.length} total bindings
          </StatusBadge>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-900">Endpoint matrix</h2>
            <p className="text-xs text-gray-500">
              Checked paths are allowed for this role. Write paths control what transactions
              can reach the node API.
            </p>
          </div>
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Allowed</th>
                <th className="px-4 py-3 text-left font-medium">Method</th>
                <th className="px-4 py-3 text-left font-medium">Path</th>
                <th className="px-4 py-3 text-left font-medium">Access</th>
                <th className="px-4 py-3 text-left font-medium">Risk</th>
                <th className="px-4 py-3 text-left font-medium">Label</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {ENDPOINTS.map((ep) => {
                const allowed = role.endpointIds.includes(ep.id);
                return (
                  <tr
                    key={ep.id}
                    className={allowed ? "bg-white hover:bg-gray-50" : "bg-gray-50/60"}
                  >
                    <td className="px-4 py-3">
                      <span
                        className={
                          allowed
                            ? "text-green-600 font-medium"
                            : "text-gray-400"
                        }
                      >
                        {allowed ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{ep.method}</td>
                    <td className="px-4 py-3 font-mono text-xs break-all text-gray-800">
                      {ep.path}
                    </td>
                    <td className="px-4 py-3">
                      {ep.access === "write" ? (
                        <StatusBadge variant="warning">write</StatusBadge>
                      ) : (
                        <StatusBadge variant="neutral">read</StatusBadge>
                      )}
                    </td>
                    <td className="px-4 py-3 capitalize text-gray-600">{ep.riskTier}</td>
                    <td className="px-4 py-3 text-gray-600">{ep.label}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PageContainer>
    </>
  );
}
