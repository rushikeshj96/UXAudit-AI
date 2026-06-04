import Link from "next/link";
import {
  BarChart3, Clock, CheckCircle, TrendingUp, Plus,
  ArrowRight, Zap, AlertTriangle, Eye, FileText
} from "lucide-react";

// Stats Cards
const statsCards = [
  { label: "Total Audits", value: "24", change: "+3 this week", icon: BarChart3, color: "text-violet-600", bg: "bg-violet-600/10", trend: "up" },
  { label: "Avg UX Score", value: "82", change: "+5 from last week", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10", trend: "up" },
  { label: "Audits This Month", value: "8", change: "of 50 limit", icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10", trend: "neutral" },
  { label: "Issues Resolved", value: "47", change: "94% resolution rate", icon: CheckCircle, color: "text-cyan-500", bg: "bg-cyan-500/10", trend: "up" },
];

// Recent audits mock data
const recentAudits = [
  { id: "1", name: "Landing Page v3", score: 87, status: "COMPLETED", time: "2 hours ago", findings: 6, severity: "HIGH" },
  { id: "2", name: "Checkout Flow", score: 64, status: "COMPLETED", time: "Yesterday", findings: 12, severity: "CRITICAL" },
  { id: "3", name: "Dashboard Overview", score: 92, status: "COMPLETED", time: "2 days ago", findings: 3, severity: "LOW" },
  { id: "4", name: "Mobile Signup", score: 71, status: "COMPLETED", time: "3 days ago", findings: 9, severity: "MEDIUM" },
  { id: "5", name: "Pricing Page", score: 79, status: "PROCESSING", time: "Just now", findings: 0, severity: "PENDING" },
];

function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth="4" className="text-border" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 1s ease-in-out" }} />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color }}>{score}</span>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-1">Good morning! 👋</h1>
          <p className="text-sm text-muted-foreground">Here's what's happening with your UX audits.</p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_20px_rgba(108,71,255,0.3)] hover:shadow-[0_0_30px_rgba(108,71,255,0.4)] transition-all duration-300 hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          New Audit
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statsCards.map((card) => (
          <div key={card.label} className="rounded-2xl bg-card border border-border p-5 hover:border-violet-600/20 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <div className="font-display text-3xl font-bold text-foreground mb-1">{card.value}</div>
            <div className="text-sm text-muted-foreground font-medium">{card.label}</div>
            <div className="mt-2 text-xs text-muted-foreground">{card.change}</div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Audits Table */}
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="font-display font-bold text-base">Recent Audits</h2>
            <Link href="/dashboard/history" className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentAudits.map((audit) => (
              <div key={audit.id} className="flex items-center gap-4 px-6 py-4 hover:bg-secondary/50 transition-colors group">
                <ScoreRing score={audit.score} size={48} />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-foreground truncate">{audit.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      audit.severity === "CRITICAL" ? "bg-red-500/10 text-red-500" :
                      audit.severity === "HIGH" ? "bg-orange-500/10 text-orange-500" :
                      audit.severity === "MEDIUM" ? "bg-amber-500/10 text-amber-500" :
                      audit.severity === "LOW" ? "bg-green-500/10 text-green-500" :
                      "bg-blue-500/10 text-blue-500"
                    }`}>
                      {audit.severity}
                    </span>
                    <span className="text-xs text-muted-foreground">{audit.findings > 0 ? `${audit.findings} findings` : "Analyzing..."} · {audit.time}</span>
                  </div>
                </div>
                {audit.status === "PROCESSING" ? (
                  <div className="flex items-center gap-2 text-xs text-blue-500 font-medium">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Processing
                  </div>
                ) : (
                  <Link href={`/dashboard/reports/${audit.id}`} className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-xs text-violet-600 font-medium transition-opacity">
                    <Eye className="w-3.5 h-3.5" /> View
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Plan Usage */}
          <div className="rounded-2xl bg-card border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-base">Plan Usage</h2>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-lg font-medium">Free Plan</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Audits this month</span>
                  <span className="font-semibold text-foreground">3 / 3</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: "100%" }} />
                </div>
                <p className="text-xs text-amber-500 mt-1.5 font-medium">Monthly limit reached</p>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Storage used</span>
                  <span className="font-semibold text-foreground">45 MB / 500 MB</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-violet-600" style={{ width: "9%" }} />
                </div>
              </div>
            </div>
            <Link href="/dashboard/billing" className="flex items-center justify-center gap-2 w-full mt-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors">
              <Zap className="w-4 h-4 fill-white" />
              Upgrade to Pro — $29/mo
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl bg-card border border-border p-5">
            <h2 className="font-display font-bold text-base mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: "Start New Audit", icon: Plus, href: "/dashboard/new", primary: true },
                { label: "View All Reports", icon: FileText, href: "/dashboard/reports" },
                { label: "Invite Team Member", icon: AlertTriangle, href: "/dashboard/team" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    action.primary
                      ? "bg-violet-600/10 text-violet-600 hover:bg-violet-600/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <action.icon className="w-4 h-4" />
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
