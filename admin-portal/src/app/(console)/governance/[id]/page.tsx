import Link from "next/link";
import { notFound } from "next/navigation";
import { GovernanceMultiApproval } from "@/components/governance/GovernanceMultiApproval";
import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  getGovernanceChangeById,
  GOVERNANCE_EVENT_META,
  GOVERNANCE_PILLAR_META,
  governanceEventAuditAction,
  governanceEventLabel,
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
    dateStyle: "medium",
    timeStyle: "short",
  });
}

type Props = { params: Promise<{ id: string }> };

export default async function GovernanceDetailPage({ params }: Props) {
  const { id } = await params;
  const g = getGovernanceChangeById(id);
  if (!g) notFound();

  const pillarMeta = GOVERNANCE_PILLAR_META[g.pillar];
  const eventMeta = GOVERNANCE_EVENT_META[g.eventType];

  return (
    <>
      <ConsoleTopBar
        title={governanceEventLabel(g.eventType)}
        subtitle={`${g.instanceSummary} · ${pillarMeta.title} · Ticket ${g.evidenceTicket}`}
        badge={g.id}
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          <Link href="/governance" className="text-indigo-600 hover:text-indigo-700">
            Governance queue
          </Link>{" "}
          / <span className="font-mono text-gray-700">{g.id}</span>
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <StatusBadge variant={stateVariant(g.state)}>{g.state.replace(/_/g, " ")}</StatusBadge>
          {g.requiresTwoPerson ? (
            <StatusBadge variant="warning">2-person rule</StatusBadge>
          ) : null}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900">Event type</h2>
              <p className="mt-1 text-sm font-medium text-gray-900">{eventMeta.label}</p>
              <p className="mt-2 text-sm text-gray-700">{eventMeta.description}</p>
              <dl className="mt-4 space-y-1 text-xs text-gray-600">
                <div className="flex flex-wrap gap-2">
                  <dt className="font-medium text-gray-500">Audit action</dt>
                  <dd className="font-mono text-indigo-800">
                    {governanceEventAuditAction(g.eventType)}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-2">
                  <dt className="font-medium text-gray-500">Instance</dt>
                  <dd>{g.instanceSummary}</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900">Description</h2>
              <p className="mt-2 text-sm text-gray-700">{g.detail}</p>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900">Pillar</h2>
              <p className="mt-1 text-sm font-medium text-gray-900">{pillarMeta.title}</p>
              <p className="mt-2 text-sm text-gray-600">{pillarMeta.description}</p>
            </section>

            {g.legacyPrivatePhaseNote ? (
              <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-sm font-semibold text-slate-900">Private-phase migration</h2>
                <p className="mt-2 text-sm text-slate-800">{g.legacyPrivatePhaseNote}</p>
              </section>
            ) : null}
          </div>

          <div className="space-y-6">
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900">Request</h2>
              <dl className="mt-3 space-y-2 text-sm text-gray-700">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Requested by
                  </dt>
                  <dd className="mt-0.5">{g.requestedBy}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Requested at
                  </dt>
                  <dd className="mt-0.5">{formatTime(g.requestedAt)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Evidence ticket
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs">{g.evidenceTicket}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Impact
                  </dt>
                  <dd className="mt-0.5">{g.impactSummary}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Effective
                  </dt>
                  <dd className="mt-0.5">
                    {g.effectiveAt ? formatTime(g.effectiveAt) : "TBD / on apply"}
                  </dd>
                </div>
              </dl>
            </section>

            <GovernanceMultiApproval
              governanceId={g.id}
              serverState={g.state}
              requiresTwoPerson={g.requiresTwoPerson}
            />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
