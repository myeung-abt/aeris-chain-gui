import Link from "next/link";
import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { INCIDENTS, severityToBadgeTone } from "@/lib/data/vsys-console";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function incidentStatusVariant(
  s: (typeof INCIDENTS)[number]["status"],
): "warning" | "success" | "neutral" {
  if (s === "open") return "warning";
  if (s === "acknowledged") return "neutral";
  return "success";
}

export default function IncidentsPage() {
  const sorted = [...INCIDENTS].sort((a, b) =>
    b.openedAt.localeCompare(a.openedAt),
  );
  const openCount = sorted.filter((i) => i.status === "open").length;
  const critCount = sorted.filter((i) => i.severity === "critical").length;

  return (
    <>
      <ConsoleTopBar
        title="Incidents & alerts"
        subtitle="Correlate operational signals with audit lines and bank notifications"
        badge={`${sorted.length} (mock)`}
      />
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/audit"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Open audit center →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Incidents</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{sorted.length}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Open</p>
            <p className="mt-2 text-2xl font-semibold text-amber-700">{openCount}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Critical severity
            </p>
            <p className="mt-2 text-2xl font-semibold text-red-700">{critCount}</p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">ID</th>
                <th className="px-4 py-3 text-left font-medium">Title</th>
                <th className="px-4 py-3 text-left font-medium">Summary</th>
                <th className="px-4 py-3 text-left font-medium">Severity</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Opened</th>
                <th className="px-4 py-3 text-left font-medium">Audit links</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {sorted.map((inc) => {
                const sev = severityToBadgeTone(inc.severity);
                const sevVariant =
                  sev === "error" ? "error" : sev === "warning" ? "warning" : "neutral";
                return (
                  <tr key={inc.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-gray-600">
                      {inc.id}
                    </td>
                    <td className="max-w-[200px] px-4 py-3 font-medium text-gray-900">
                      {inc.title}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-gray-600">{inc.summary}</td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={sevVariant}>{inc.severity}</StatusBadge>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={incidentStatusVariant(inc.status)}>{inc.status}</StatusBadge>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {formatTime(inc.openedAt)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">
                      {inc.linkedAuditIds.length === 1
                        ? inc.linkedAuditIds[0]
                        : `${inc.linkedAuditIds.length} ids`}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/incidents/${inc.id}`}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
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
      </PageContainer>
    </>
  );
}
