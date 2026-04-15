import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CONSORTIUM_MEMBERS } from "@/lib/data/vsys-console";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function memberVariant(
  s: (typeof CONSORTIUM_MEMBERS)[number]["status"],
): "active" | "warning" | "disabled" {
  if (s === "active") return "active";
  if (s === "suspended") return "warning";
  return "disabled";
}

export default function ConsortiumOverviewPage() {
  return (
    <>
      <ConsoleTopBar
        title="Consortium overview"
        subtitle="Read-first network map snapshot — mutating membership stays behind governance controls"
      />
      <PageContainer>
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-indigo-900">
          <strong className="font-semibold">Design note.</strong> High-impact changes (add/remove
          bank, emergency pause, fee parameters) should emit audit lines with 2-person approval
          metadata and member-bank visibility per your operating model.
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Member</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Onboarded</th>
                <th className="px-4 py-3 text-left font-medium">Network map</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {CONSORTIUM_MEMBERS.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-semibold text-gray-900">{m.shortName}</td>
                  <td className="px-4 py-4">
                    <StatusBadge variant={memberVariant(m.status)}>{m.status}</StatusBadge>
                  </td>
                  <td className="px-4 py-4 text-gray-600">{formatTime(m.onboardedAt)}</td>
                  <td className="px-4 py-4 font-mono text-xs text-gray-600">
                    {m.networkMapVersion}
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
