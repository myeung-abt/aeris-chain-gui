import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getIncidentById, severityToBadgeTone } from "@/lib/data/vsys-console";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function incidentStatusVariant(
  s: "open" | "acknowledged" | "resolved",
): "warning" | "success" | "neutral" {
  if (s === "open") return "warning";
  if (s === "acknowledged") return "neutral";
  return "success";
}

type Props = { params: Promise<{ id: string }> };

export default async function IncidentDetailPage({ params }: Props) {
  const { id } = await params;
  const inc = getIncidentById(id);
  if (!inc) notFound();

  const sev = severityToBadgeTone(inc.severity);
  const sevVariant =
    sev === "error" ? "error" : sev === "warning" ? "warning" : "neutral";

  return (
    <>
      <ConsoleTopBar title={inc.title} subtitle={`Opened ${formatTime(inc.openedAt)}`} badge={inc.id} />
      <PageContainer>
        <p className="text-sm text-gray-500">
          <Link href="/incidents" className="text-indigo-600 hover:text-indigo-700">
            Incidents & alerts
          </Link>{" "}
          / <span className="font-mono text-gray-700">{inc.id}</span>
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <StatusBadge variant={sevVariant}>{inc.severity}</StatusBadge>
          <StatusBadge variant={incidentStatusVariant(inc.status)}>{inc.status}</StatusBadge>
        </div>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900">Summary</h2>
          <p className="mt-2 text-sm text-gray-700">{inc.summary}</p>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900">Linked audit events</h2>
          <p className="mt-1 text-xs text-gray-500">
            Cross-check these IDs in the audit center for immutable evidence.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {inc.linkedAuditIds.map((id) => (
              <li key={id}>
                <Link
                  href="/audit"
                  className="inline-block rounded-md bg-gray-100 px-3 py-1.5 font-mono text-xs text-indigo-700 hover:bg-gray-200"
                >
                  {id}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </PageContainer>
    </>
  );
}
