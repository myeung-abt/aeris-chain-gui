import Link from "next/link";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ROLES, countWriteEndpointsForRole } from "@/lib/data/rbac";

export default function RolesPage() {
  return (
    <>
      <DashboardTopBar
        title="Roles & endpoints"
        subtitle="Map Aeris roles to REST paths that may write to the chain"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Access control / <span className="text-gray-700">Roles & endpoints</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm text-gray-600">
            Default roles cover user admin, vnode lifecycle, developer flows, and execution.
            Add custom roles (for example cross-chain trader) and bind only the write paths
            required.
          </p>
          <button
            type="button"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            New custom role
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Role</th>
                <th className="px-4 py-3 text-left font-medium">Type</th>
                <th className="px-4 py-3 text-left font-medium">Write paths</th>
                <th className="px-4 py-3 text-left font-medium">Description</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {ROLES.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-mono text-sm text-gray-900">{r.name}</td>
                  <td className="px-4 py-4">
                    {r.isSystem ? (
                      <StatusBadge variant="neutral">System</StatusBadge>
                    ) : (
                      <StatusBadge variant="warning">Custom</StatusBadge>
                    )}
                  </td>
                  <td className="px-4 py-4">{countWriteEndpointsForRole(r)}</td>
                  <td className="max-w-md px-4 py-4 text-gray-600">{r.description}</td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href={`/access/roles/${r.id}`}
                      className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Endpoint matrix
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageContainer>
    </>
  );
}
