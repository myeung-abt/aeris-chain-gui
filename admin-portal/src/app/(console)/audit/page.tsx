import Link from "next/link";
import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  AUDIT_EVENTS,
  type AuditCategory,
  categoryLabel,
  severityToBadgeTone,
} from "@/lib/data/vsys-console";
import { cn } from "@/lib/utils/cn";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const ALL_CATEGORIES: AuditCategory[] = [
  "notary_consensus",
  "cluster_admin",
  "consortium_governance",
  "portal_access",
  "bank_notification",
  "security",
];

type Search = { category?: string };

export default async function AuditCenterPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const { category } = await searchParams;
  const active =
    category && ALL_CATEGORIES.includes(category as AuditCategory)
      ? (category as AuditCategory)
      : undefined;

  const rows = active ? AUDIT_EVENTS.filter((e) => e.category === active) : AUDIT_EVENTS;

  const criticalCount = AUDIT_EVENTS.filter((e) => e.severity === "critical").length;
  const bankVisible = AUDIT_EVENTS.filter((e) => e.visibleToMemberBanks).length;

  return (
    <>
      <ConsoleTopBar
        title="Audit center"
        subtitle="Immutable-style event stream — IDs and metadata only; no bank vault or transaction payloads."
        badge="Compliance Auditor (default)"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Priority view for VSYS · Events marked “member-visible” mirror what banks can verify.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Events (sample)
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{AUDIT_EVENTS.length}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Critical (sample)
            </p>
            <p className="mt-2 text-2xl font-semibold text-red-700">{criticalCount}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Member-bank visible
            </p>
            <p className="mt-2 text-2xl font-semibold text-indigo-700">{bankVisible}</p>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Category
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link
              href="/audit"
              className={cn(
                "rounded-md border px-3 py-2 text-xs font-medium",
                !active
                  ? "border-indigo-600 bg-white text-indigo-600"
                  : "border-gray-200 bg-gray-100 text-gray-500 hover:bg-gray-50",
              )}
            >
              All
            </Link>
            {ALL_CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/audit?category=${c}`}
                className={cn(
                  "rounded-md border px-3 py-2 text-xs font-medium",
                  active === c
                    ? "border-indigo-600 bg-white text-indigo-600"
                    : "border-gray-200 bg-gray-100 text-gray-500 hover:bg-gray-50",
                )}
              >
                {categoryLabel(c)}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            Export to SIEM (CEF/JSON) and retention policies — wire in production.
          </p>
          <button
            type="button"
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
          >
            Export slice…
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Time</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Action</th>
                <th className="px-4 py-3 text-left font-medium">Actor</th>
                <th className="px-4 py-3 text-left font-medium">Target</th>
                <th className="px-4 py-3 text-left font-medium">Summary</th>
                <th className="px-4 py-3 text-left font-medium">Correlation</th>
                <th className="px-4 py-3 text-left font-medium">Banks</th>
                <th className="px-4 py-3 text-left font-medium">Sev</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {rows.map((e) => {
                const tone = severityToBadgeTone(e.severity);
                const variant =
                  tone === "error" ? "error" : tone === "warning" ? "warning" : "neutral";
                return (
                  <tr key={e.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {formatTime(e.at)}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{categoryLabel(e.category)}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-900">{e.action}</td>
                    <td className="max-w-[160px] px-4 py-3">
                      <p className="truncate text-gray-900">{e.actor}</p>
                      <p className="truncate text-xs text-gray-500">{e.actorRole}</p>
                    </td>
                    <td className="max-w-[140px] truncate px-4 py-3 font-mono text-xs">
                      {e.target}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-gray-600">{e.detail}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{e.correlationId}</td>
                    <td className="px-4 py-3">
                      {e.visibleToMemberBanks ? (
                        <StatusBadge variant="success">Visible</StatusBadge>
                      ) : (
                        <StatusBadge variant="neutral">VSYS only</StatusBadge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={variant}>{e.severity}</StatusBadge>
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
