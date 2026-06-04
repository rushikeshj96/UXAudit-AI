"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import { 
  LayoutDashboard, 
  MessageSquarePlus, 
  History, 
  Bookmark, 
  Settings, 
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Moon,
  Sun,
  Monitor
} from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

export const Sidebar = () => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user, isLoaded } = useUser();

  const toggleSidebar = () => setCollapsed(!collapsed);

  const navItems = [
    { name: "New Audit", path: "/audit", icon: MessageSquarePlus },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Saved Reports", path: "/saved", icon: Bookmark },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  const recentAudits = [
    { id: "1", title: "Landing Page Redesign" },
    { id: "2", title: "Checkout Flow UX" },
    { id: "3", title: "Mobile App Onboarding" },
  ];

  return (
    <motion.div
      initial={{ width: 260 }}
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="flex flex-col h-screen border-r border-border bg-card relative shadow-sm"
    >
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-4 top-6 bg-card border border-border rounded-full p-1.5 shadow-sm text-muted-foreground hover:text-foreground transition-colors z-50"
      >
        {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
      </button>

      {/* Header / Logo */}
      <div className="flex items-center h-16 px-4 shrink-0">
        <Link href="/audit" className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center shrink-0">
            <span className="text-white font-display font-bold text-lg leading-none">U</span>
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-display font-semibold text-lg tracking-tight whitespace-nowrap"
              >
                UXAudit <span className="text-violet-500">AI</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-6">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium"
                    : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                <item.icon size={20} className={isActive ? "text-violet-500" : "text-muted-foreground group-hover:text-foreground"} />
                {!collapsed && <span className="whitespace-nowrap">{item.name}</span>}
              </Link>
            );
          })}
        </div>

        {/* Recent Audits (Hidden when collapsed) */}
        {!collapsed && (
          <div className="space-y-2">
            <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Recent Audits
            </h3>
            <div className="space-y-0.5">
              {recentAudits.map((audit) => (
                <Link
                  key={audit.id}
                  href={`/audit/${audit.id}`}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary/80 hover:text-foreground transition-colors group"
                >
                  <History size={16} className="text-muted-foreground/70 group-hover:text-foreground" />
                  <span className="truncate">{audit.title}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Footer / User / Theme */}
      <div className="p-4 border-t border-border shrink-0 flex flex-col gap-4">
        {/* Theme Toggle */}
        {!collapsed ? (
          <div className="flex items-center bg-secondary/50 rounded-lg p-1">
            <button onClick={() => setTheme("light")} className={`flex-1 flex justify-center py-1.5 rounded-md transition-colors ${theme === "light" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}><Sun size={16} /></button>
            <button onClick={() => setTheme("dark")} className={`flex-1 flex justify-center py-1.5 rounded-md transition-colors ${theme === "dark" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}><Moon size={16} /></button>
            <button onClick={() => setTheme("system")} className={`flex-1 flex justify-center py-1.5 rounded-md transition-colors ${theme === "system" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}><Monitor size={16} /></button>
          </div>
        ) : (
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex justify-center p-2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        )}

        {/* User Profile */}
        <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"} `}>
          <UserButton 
            afterSignOutUrl="/sign-in" 
            appearance={{
              elements: { avatarBox: "w-9 h-9" }
            }} 
          />
          {!collapsed && isLoaded && user && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium text-foreground truncate">
                {user.fullName || user.username || "User"}
              </span>
              <span className="text-xs text-muted-foreground truncate">
                {user.primaryEmailAddress?.emailAddress}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
