"use client";

import { useRouter, usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, CheckSquare, Zap } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/tasks", label: "My Tasks", icon: CheckSquare },
];

export default function Sidebar({ user }: any) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <aside className="w-52 h-screen bg-[#0f172a] flex flex-col justify-between py-5 px-3 shrink-0 border-r border-white/5">
      {/* Logo */}
      <div>
        <div className="flex items-center gap-2.5 px-3 mb-7">
          <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/30">
            <Zap size={13} className="text-white" fill="white" />
          </div>
          <span className="text-white text-sm font-bold tracking-wide">Task Management system</span>
        </div>

        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">Menu</p>

        <nav className="space-y-0.5">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <button
                key={href}
                onClick={() => router.push(href)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User + Logout */}
      <div className="space-y-2 px-1">
        <div className="flex items-center gap-2.5 px-3 py-3 rounded-xl bg-white/5 border border-white/10">
          <div className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user?.name || "User"}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.email || "—"}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-slate-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all cursor-pointer"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
