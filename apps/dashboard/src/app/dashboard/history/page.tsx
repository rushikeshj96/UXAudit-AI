"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Filter, Eye, Download, MoreHorizontal,
  TrendingUp, TrendingDown, Minus, Clock, AlertTriangle,
  CheckCircle, BarChart3, Loader2
} from "lucide-react";

const audits = [
  { id: "1", name: "Landing Page v3", project: "Main Website", score: 87, status: "COMPLETED", created: "2 hours ago", findings: 6, severity: "HIGH" },
  { id: "2", name: "Checkout Flow", project: "E-commerce", score: 64, status: "COMPLETED", created: "Yesterday", findings: 12, severity: "CRITICAL" },
  { id: "3", name: "Dashboard Overview", project: "SaaS App", score: 92, status: "COMPLETED", created: "2 days ago", findings: 3, severity: "LOW" },
  { id: "4", name: "Mobile Signup", project: "Main Website", score: 71, status: "COMPLETED", created: "3 days ago", findings: 9, severity: "MEDIUM" },
  { id: "5", name: "Pricing Page", project: "Main Website", score: 79, status: "COMPLETED", created: "4 days ago", findings: 7, severity: "MEDIUM" },
  { id: "6", name: "Onboarding Flow", project: "SaaS App", score: 58, status: "COMPLETED", created: "5 days ago", findings: 15, severity: "CRITICAL" },
  { id: "7", name: "Settings Page", project: "SaaS App", score: 88, status: "COMPLETED", created: "1 week ago", findings: 4, severity: "LOW" },
  { id: "8", name: "Help Center", project: "Support Site", score: 95, status: "COMPLETED", created: "1 week ago", findings: 2, severity: "LOW" },
  { id: "9", name: "Email Templates", project: "Marketing", score: 73, status: "FAILED", created: "2 weeks ago", findings: 0, severity: "PENDING" },
  { id: "10", name: "Blog Article Page", project: "Marketing", score: 82, status: "COMPLETED", created: "2 weeks ago", findings: 5, severity: "MEDIUM" },
];

const severityConfig = {
  CRITICAL: { color: "text-red-500", bg: "bg-red-500/10" },
  HIGH:     { color: "text-orange-500", bg: "bg-orange-500/10" },
  MEDIUM:   { color: "text-amber-500", bg: "bg-amber-500/10" },
  LOW:      { color: "text-green-500", bg: "bg-green-500/10" },
  PENDING:  { color: "text-blue-500", bg: "bg-blue-500/10" },
};

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? "text-green-500" : score >= 60 ? "text-amber-500" : "text-red-500";
  const bg = score >= 80 ? "bg-green-500/10" : score >= 60 ? "bg-amber-500/10" : "bg-red-500/10";
  return (
    <span className={`inline-flex items-center font-bold text-sm px-2.5 py-1 rounded-lg ${color} ${bg}`}>
      {score}
    </span>
  );
}

export default function AuditHistoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filtered = audits.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.project.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "ALL" || a.severity === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold mb-1">Audit History</h1>
          <p className="text-sm text-muted-foreground">{audits.length} total audits · Track your UX improvements over time</p>
        </div>
        <Link href="/dashboard/new" className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_16px_rgba(108,71,255,0.3)] transition-all duration-200 hover:-translate-y-0.5">
          + New Audit
        </Link>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search audits or projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                filter === f ? "bg-violet-600 text-white" : "border border-border text-muted-foreground hover:bg-secondary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3.5">Audit Name</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Project</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Score</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Severity</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Findings</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Created</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((audit) => {
                const sev = severityConfig[audit.severity as keyof typeof severityConfig];
                return (
                  <tr key={audit.id} className="hover:bg-secondary/30 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="font-medium text-sm text-foreground">{audit.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {audit.status === "FAILED" ? (
                          <span className="text-red-500 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Processing Failed</span>
                        ) : audit.status === "PROCESSING" ? (
                          <span className="text-blue-500 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Processing…</span>
                        ) : (
                          <span className="text-green-500 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Complete</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">{audit.project}</td>
                    <td className="px-4 py-4"><ScoreBadge score={audit.score} /></td>
                    <td className="px-4 py-4">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${sev.bg} ${sev.color}`}>{audit.severity}</span>
                    </td>
                    <td className="px-4 py-4 text-sm text-foreground font-medium">{audit.findings > 0 ? audit.findings : "—"}</td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">{audit.created}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/dashboard/reports/${audit.id}`} className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-violet-600">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground mb-1">No audits found</p>
            <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
