import Link from "next/link";
import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  GOVERNANCE_QUEUE,
  GOVERNANCE_PILLAR_ORDER,
  governanceEventAuditAction,
  governanceEventLabel,
  governancePillarShortLabel,
  type GovernanceChange,
} from "@/lib/data/vsys-console";

function stateVariant(
  s: GovernanceChange["state"],
): "pending" | "success" | "warning" | "error" | "neutral" {
  if (s === "pending_second_approval") return "pending";
  if (s === "approved") return "warning";
  if (s === "applied") return "success";
  if (s === "rejected") return "error";
  return "neutral";
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export default function GovernanceListPage() {
  const sorted = [...GOVERNANCE_QUEUE].sort((a, b) =>
    b.requestedAt.localeCompare(a.requestedAt),
  );
  const total = sorted.length;
  const awaitingSecond = sorted.filter((g) => g.state === "pending_second_approval").length;
  const drafts = sorted.filter((g) => g.state === "draft").length;

  return (
    <>
      <ConsoleTopBar
        title="Governance queue"
        subtitle="Consortium rail, relay, notary, and network map — open an item for full context and approvals"
        badge={`${total} items (mock)`}
      />
      <PageContainer>
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
          <strong className="font-semibold">Architecture shift.</strong> This queue is for{" "}
          <span className="font-medium">Consortium Operator Admin</span> scope. Per-bank
          validator registries and bank-internal RBAC stay with each bank.
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Items</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{total}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Awaiting 2nd approver
            </p>
            <p className="mt-2 text-2xl font-semibold text-amber-700">{awaitingSecond}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Drafts</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{drafts}</p>
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-600">
          Each row uses a <strong className="font-medium">pre-defined event type</strong> (stable
          label + audit action) plus an instance line for the specific target. Open a row for
          evidence, migration notes, and approvals.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">ID</th>
                <th className="px-4 py-3 text-left font-medium">Event</th>
                <th className="px-4 py-3 text-left font-medium">Instance</th>
                <th className="px-4 py-3 text-left font-medium">Pillar</th>
                <th className="px-4 py-3 text-left font-medium">State</th>
                <th className="px-4 py-3 text-left font-medium">2-person</th>
                <th className="px-4 py-3 text-left font-medium">Requested</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {sorted.map((g) => (
                <tr key={g.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-gray-600">
                    {g.id}
                  </td>
                  <td className="max-w-[220px] px-4 py-3">
                    <p className="font-medium leading-snug text-gray-900">
                      {governanceEventLabel(g.eventType)}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] leading-tight text-indigo-700">
                      {governanceEventAuditAction(g.eventType)}
                    </p>
                  </td>
                  <td className="max-w-xs px-4 py-3 text-xs text-gray-600">{g.instanceSummary}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {governancePillarShortLabel(g.pillar)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={stateVariant(g.state)}>
                      {g.state.replace(/_/g, " ")}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3">{g.requiresTwoPerson ? "Yes" : "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {formatTime(g.requestedAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/governance/${g.id}`}
                      className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Pillars (for filters later):{" "}
          {GOVERNANCE_PILLAR_ORDER.map((p) => governancePillarShortLabel(p)).join(" · ")}
        </p>
      </PageContainer>
    </>
  );
}
