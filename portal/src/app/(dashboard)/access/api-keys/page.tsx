import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { API_KEYS, getRoleById } from "@/lib/data/rbac";

function formatTime(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function ApiKeysPage() {
  return (
    <>
      <DashboardTopBar
        title="API keys"
        subtitle="Service principals with bounded roles — never broader than the automation needs"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Access control / <span className="text-gray-700">API keys</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm text-gray-600">
            Keys should map to a small role set. Show operators the implied write endpoints
            before issuance (wizard in a later iteration).
          </p>
          <button
            type="button"
            className="rounded-md bg-indigo-700 px-4 py-2 text-sm text-white hover:bg-indigo-800"
          >
            Create API key
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium">Prefix</th>
                <th className="px-4 py-3 text-left font-medium">Roles</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Created</th>
                <th className="px-4 py-3 text-left font-medium">Last used</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {API_KEYS.map((k) => (
                <tr key={k.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">{k.name}</td>
                  <td className="px-4 py-4 font-mono text-xs text-gray-500">{k.prefix}••••</td>
                  <td className="max-w-xs px-4 py-4 text-gray-600">
                    {k.roleIds
                      .map((rid) => getRoleById(rid)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </td>
                  <td className="px-4 py-4">
                    {k.status === "active" ? (
                      <StatusBadge variant="active">active</StatusBadge>
                    ) : (
                      <StatusBadge variant="disabled">revoked</StatusBadge>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {formatTime(k.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {formatTime(k.lastUsedAt)}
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
