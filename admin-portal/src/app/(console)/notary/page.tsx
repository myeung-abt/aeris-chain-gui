import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { NOTARY_WORKERS } from "@/lib/data/vsys-console";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function workerVariant(
  s: (typeof NOTARY_WORKERS)[number]["status"],
): "active" | "warning" | "error" {
  if (s === "healthy") return "active";
  if (s === "degraded") return "warning";
  return "error";
}

export default function NotaryHealthPage() {
  return (
    <>
      <ConsoleTopBar
        title="Notary health"
        subtitle="Workers, versions, and queues — no validating access to bank transaction content"
      />
      <PageContainer>
        <p className="text-sm text-gray-600">
          Notary consensus operators sign state references only. Use this view for capacity and
          release posture; deep config changes stay in change-managed pipelines.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Worker</th>
                <th className="px-4 py-3 text-left font-medium">Region</th>
                <th className="px-4 py-3 text-left font-medium">Version</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Queue depth</th>
                <th className="px-4 py-3 text-left font-medium">Last heartbeat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {NOTARY_WORKERS.map((w) => (
                <tr key={w.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-mono text-xs text-gray-900">{w.id}</td>
                  <td className="px-4 py-4">{w.region}</td>
                  <td className="px-4 py-4 font-mono text-xs">{w.version}</td>
                  <td className="px-4 py-4">
                    <StatusBadge variant={workerVariant(w.status)}>{w.status}</StatusBadge>
                  </td>
                  <td className="px-4 py-4">{w.queueDepth}</td>
                  <td className="px-4 py-4 text-gray-600">{formatTime(w.lastHeartbeatAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageContainer>
    </>
  );
}
