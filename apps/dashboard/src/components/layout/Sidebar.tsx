"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, PlusCircle, History, FileText,
  CreditCard, Settings, Zap, ChevronRight,
  Users, Bell, HelpCircle, LogOut
} from "lucide-react";

const navGroups = [
  {
    label: "Main",
    items: [
      { label: "Dashboard",     href: "/dashboard",         icon: LayoutDashboard },
      { label: "New Audit",     href: "/dashboard/new",     icon: PlusCircle },
      { label: "Audit History", href: "/dashboard/history", icon: History },
      { label: "Reports",       href: "/dashboard/reports", icon: FileText },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Billing",  href: "/dashboard/billing",  icon: CreditCard },
      { label: "Team",     href: "/dashboard/team",     icon: Users },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-[0_0_12px_rgba(108,71,255,0.4)]">
          <Zap className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="font-display font-bold text-lg tracking-tight">
          UXAudit <span className="gradient-text">AI</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                      active
                        ? "bg-violet-600/10 text-violet-600"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-violet-600" : ""}`} />
                    <span className="flex-1">{item.label}</span>
                    {item.label === "New Audit" && (
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border p-3 space-y-1">
        {[
          { label: "Notifications", icon: Bell },
          { label: "Help & Support", icon: HelpCircle },
        ].map((item) => (
          <button key={item.label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200">
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}

        {/* User Profile */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary cursor-pointer transition-all duration-200 mt-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            U
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-foreground truncate">User Name</div>
            <div className="text-xs text-muted-foreground truncate">user@example.com</div>
          </div>
          <LogOut className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
