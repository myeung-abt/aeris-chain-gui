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
  { kind: "single", href: "/audit", label: "Audit center" },
  { kind: "single", href: "/incidents", label: "Incidents & alerts" },
  { kind: "single", href: "/notary", label: "Notary health" },
  {
    kind: "group",
    label: "Consortium",
    children: [
      { href: "/consortium", label: "Overview" },
      { href: "/governance", label: "Governance queue" },
    ],
  },
  { kind: "single", href: "/settings", label: "Portal & access" },
];

export function ConsoleSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-gray-200 bg-slate-900 text-slate-100 lg:flex">
      <div className="border-b border-slate-700 px-6 py-5">
        <p className="text-lg font-semibold text-white">VSYS Admin</p>
        <p className="text-xs text-slate-400">Consortium operator console</p>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {nav.map((item) =>
          item.kind === "single" ? (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-md px-3 py-2 text-sm font-medium",
                pathname === item.href || pathname.startsWith(`${item.href}/`)
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ) : (
            <div key={item.label}>
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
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
                          ? "bg-slate-800 font-medium text-white"
                          : "text-slate-300 hover:bg-slate-800/80 hover:text-white",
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
      <div className="border-t border-slate-700 p-4 text-xs text-slate-500">
        Mock UI · No transaction content · Wire to audit store & APIs
      </div>
    </aside>
  );
}
