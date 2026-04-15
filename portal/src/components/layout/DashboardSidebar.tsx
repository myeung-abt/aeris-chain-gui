"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

type NavSingle = { kind: "single"; href: string; label: string };
type NavGroup = {
  kind: "group";
  label: string;
  children: { href: string; label: string }[];
};

const nav: (NavSingle | NavGroup)[] = [
  { kind: "single", href: "/overview", label: "Overview" },
  {
    kind: "group",
    label: "Access control",
    children: [
      { href: "/access/users", label: "Users" },
      { href: "/access/groups", label: "Groups" },
      { href: "/access/roles", label: "Roles & endpoints" },
      { href: "/access/api-keys", label: "API keys" },
    ],
  },
  { kind: "single", href: "/audit", label: "Compliance & audit" },
  { kind: "single", href: "/settings", label: "Settings" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-gray-200 bg-white lg:flex">
      <div className="border-b border-gray-200 px-6 py-5">
        <p className="text-lg font-semibold text-gray-900">Aeris Bank Node</p>
        <p className="text-xs text-gray-500">RBAC & operator console</p>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {nav.map((item) =>
          item.kind === "single" ? (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-md px-3 py-2 text-sm font-medium",
                pathname === item.href
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-50",
              )}
            >
              {item.label}
            </Link>
          ) : (
            <div key={item.label}>
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                {item.label}
              </p>
              <ul className="space-y-1">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      className={cn(
                        "block rounded-md px-3 py-2 text-sm",
                        pathname === child.href ||
                          pathname.startsWith(child.href + "/")
                          ? "bg-indigo-50 font-medium text-indigo-700"
                          : "text-gray-700 hover:bg-gray-50",
                      )}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ),
        )}
      </nav>
      <div className="border-t border-gray-200 p-4 text-xs text-gray-500">
        Mock data for UI design. Wire to Aeris REST API for production.
      </div>
    </aside>
  );
}
