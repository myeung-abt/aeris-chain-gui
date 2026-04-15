import { ConsoleTopBar } from "@/components/layout/ConsoleTopBar";
import { PageContainer } from "@/components/layout/PageContainer";

export default function PortalSettingsPage() {
  return (
    <>
      <ConsoleTopBar
        title="Portal & access"
        subtitle="VSYS internal RBAC — who can export audit, acknowledge incidents, or queue governance"
      />
      <PageContainer>
        <div className="max-w-xl space-y-6 rounded-xl border border-gray-200 bg-white p-6">
          <div>
            <label className="text-sm font-semibold text-gray-900" htmlFor="sso">
              SSO realm
            </label>
            <input
              id="sso"
              readOnly
              className="mt-2 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-600"
              value="vsys-admin (mock) — separate from bank operator portal"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900">Role templates</label>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-gray-600">
              <li>Compliance Auditor (VSYS) — read-only audit & exports</li>
              <li>Notary Cluster Admin — infra changes (logged, bank-visible)</li>
              <li>Consortium Operator Admin — governance queue + 2-person where required</li>
            </ul>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900">Meta-audit</label>
            <p className="mt-1 text-sm text-gray-600">
              Portal logins, role grants, and export jobs should themselves emit audit events (
              <span className="font-mono">portal_access</span> category).
            </p>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
