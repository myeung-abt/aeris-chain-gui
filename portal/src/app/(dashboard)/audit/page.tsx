import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AUDIT_EVENTS } from "@/lib/data/rbac";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AuditPage() {
  return (
    <>
      <DashboardTopBar
        title="Compliance & audit"
        subtitle="Immutable-style log of IAM changes and notable denials (mock data)"
      />
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            Every grant, revocation, and API key change should mirror your bank retention
            policy. Sensitive roles (for example cross-chain) may require dual notification.
          </p>
          <button
            type="button"
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
          >
            Export CSV
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Time</th>
                <th className="px-4 py-3 text-left font-medium">Actor</th>
                <th className="px-4 py-3 text-left font-medium">Action</th>
                <th className="px-4 py-3 text-left font-medium">Target</th>
                <th className="px-4 py-3 text-left font-medium">Detail</th>
                <th className="px-4 py-3 text-left font-medium">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {AUDIT_EVENTS.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                    {formatTime(e.at)}
                  </td>
                  <td className="max-w-[180px] px-4 py-4 font-mono text-xs break-all text-gray-600">
                    {e.actor}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-gray-900">{e.action}</td>
                  <td className="max-w-[200px] px-4 py-4 text-gray-600">{e.target}</td>
                  <td className="max-w-md px-4 py-4 text-gray-600">{e.detail}</td>
                  <td className="px-4 py-4">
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
