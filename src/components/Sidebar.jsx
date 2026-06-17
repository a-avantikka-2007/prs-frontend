"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiActivity, FiCamera, FiGrid, FiImage, FiLink, FiLogOut, FiShield } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: FiGrid },
  { href: "/profile-scan", label: "Profile Scan", icon: FiLink },
  { href: "/screenshot-scan", label: "Screenshot Scan", icon: FiCamera },
  { href: "/image-scan", label: "Image Scan", icon: FiImage },
  { href: "/reports", label: "Reports", icon: FiActivity }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="border-b border-line bg-ink/88 px-4 py-4 backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r lg:px-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-neon/40 bg-neon/10 text-neon">
          <FiShield size={22} />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Privacy Risk Scanner</p>
          <p className="text-xs text-slate-500">Social exposure defense</p>
        </div>
      </div>

      <nav className="mt-6 grid gap-2 sm:grid-cols-5 lg:grid-cols-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-center gap-2 rounded-md px-3 py-3 text-sm font-medium transition lg:justify-start ${
                active
                  ? "border border-neon/40 bg-neon/10 text-neon"
                  : "border border-transparent text-slate-400 hover:border-line hover:bg-panel hover:text-white"
              }`}
            >
              <Icon />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 hidden rounded-md border border-line bg-panel/70 p-4 lg:block">
        <p className="text-sm font-semibold text-white">{user?.name}</p>
        <p className="mt-1 truncate text-xs text-slate-500">{user?.email}</p>
        <button type="button" onClick={logout} className="btn-secondary mt-4 w-full py-2">
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  );
}
