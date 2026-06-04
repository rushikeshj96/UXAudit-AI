import Link from "next/link";
import { Users, Activity, Settings, Database, ArrowLeft } from "lucide-react";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="font-display font-bold text-lg">Admin Panel</span>
          </div>
          <p className="text-xs text-muted-foreground">Superuser Access</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors text-foreground">
            <Activity className="w-4 h-4 text-violet-600" /> Overview
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors text-muted-foreground">
            <Users className="w-4 h-4" /> User Management
          </Link>
          <Link href="/admin/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors text-muted-foreground">
            <Database className="w-4 h-4" /> System Analytics
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors text-muted-foreground">
            <Settings className="w-4 h-4" /> App Config
          </Link>
        </nav>

        <div className="p-4 border-t border-border">
          <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-secondary transition-colors text-muted-foreground">
            <ArrowLeft className="w-4 h-4" /> Back to App
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
