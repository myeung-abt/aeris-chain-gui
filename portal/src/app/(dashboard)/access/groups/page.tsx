import Link from "next/link";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { GROUPS, getRoleById } from "@/lib/data/rbac";

export default function GroupsPage() {
  return (
    <>
      <DashboardTopBar
        title="Groups"
        subtitle="Nested groups inherit roles; assign users to desks or functions"
      />
      <PageContainer>
        <p className="text-sm text-gray-500">
          Access control / <span className="text-gray-700">Groups</span>
        </p>
        <p className="mt-2 max-w-3xl text-sm text-gray-600">
          Example: <span className="font-mono text-xs">CIMB_Traders</span> inherits flow
          execution and cross-chain roles. Individual users can still receive extra direct
          roles.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Group</th>
                <th className="px-4 py-3 text-left font-medium">Parent</th>
                <th className="px-4 py-3 text-left font-medium">Inherited roles</th>
                <th className="px-4 py-3 text-left font-medium">Members</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {GROUPS.map((g) => (
                <tr key={g.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">{g.name}</td>
                  <td className="px-4 py-4 text-gray-600">{g.parentId ? g.parentId : "—"}</td>
                  <td className="max-w-md px-4 py-4 text-gray-600">
                    {g.inheritedRoleIds
                      .map((rid) => getRoleById(rid)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </td>
                  <td className="px-4 py-4">{g.memberCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          <Link href="/access/users" className="font-medium text-indigo-600 hover:text-indigo-700">
            Manage user membership
          </Link>{" "}
          from the Users screen.
        </p>
      </PageContainer>
    </>
  );
}
