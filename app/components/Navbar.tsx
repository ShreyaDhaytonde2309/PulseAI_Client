"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_LINKS, ROUTES, SITE_NAME } from "@/app/constants/config";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-900 px-6 py-4 shadow-md">
      <Link href={ROUTES.home} className="text-lg font-bold text-white">
        {SITE_NAME}
      </Link>

      <div className="flex gap-6">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive
                  ? "text-white"
                  : "text-purple-100 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
