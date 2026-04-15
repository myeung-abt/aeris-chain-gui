"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/overview", label: "Overview" },
  { href: "/access/users", label: "Users" },
  { href: "/access/groups", label: "Groups" },
  { href: "/access/roles", label: "Roles" },
  { href: "/access/api-keys", label: "API keys" },
  { href: "/audit", label: "Audit" },
  { href: "/settings", label: "Settings" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="border-b border-gray-200 bg-white lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="text-sm font-semibold text-gray-900">Menu</span>
        <button
          type="button"
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? "Close" : "Open"}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-gray-100 px-4 py-3">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm",
                    pathname === l.href || pathname.startsWith(l.href + "/")
                      ? "bg-indigo-50 font-medium text-indigo-700"
                      : "text-gray-700 hover:bg-gray-50",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
