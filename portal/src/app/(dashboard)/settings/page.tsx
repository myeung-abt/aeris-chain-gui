import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";

export default function SettingsPage() {
  return (
    <>
      <DashboardTopBar
        title="Settings"
        subtitle="Session, notifications, and integration placeholders"
      />
      <PageContainer>
        <div className="max-w-xl space-y-6 rounded-xl border border-gray-200 bg-white p-6">
          <div>
            <label className="text-sm font-semibold text-gray-900" htmlFor="bank">
              Bank context
            </label>
            <input
              id="bank"
              readOnly
              className="mt-2 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-700"
              value="CIMB (mock)"
            />
            <p className="mt-1 text-xs text-gray-500">
              Read-only label from deployment config.
            </p>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900" htmlFor="pam">
              PAM integration
            </label>
            <p className="mt-1 text-sm text-gray-600">
              Super admin credentials should be vaulted in your PAM program; this UI only
              orchestrates Aeris RBAC after authenticated SSO.
            </p>
            <input
              id="pam"
              readOnly
              className="mt-2 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-500"
              value="Not connected (design)"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900">Notifications</label>
            <p className="mt-2 text-sm text-gray-600">
              Email compliance when cross-chain roles change — configure in a later phase.
            </p>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
