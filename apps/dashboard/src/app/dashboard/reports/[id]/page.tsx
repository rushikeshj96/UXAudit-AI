"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle, AlertTriangle, Info, TrendingUp,
  Download, Share2, ChevronDown, Eye, Shield,
  MousePointer2, ArrowUpRight
} from "lucide-react";

// Sample report data
const reportData = {
  name: "Landing Page v3",
  screenshotUrl: null,
  scores: { overall: 82, visual: 88, accessibility: 91, usability: 75, conversion: 68 },
  findings: [
    { id: "1", severity: "CRITICAL", category: "Accessibility", title: "Primary CTA button has insufficient color contrast ratio", description: "The CTA button 'Get Started' uses text color #767676 on a #FFFFFF background, yielding a contrast ratio of 3.18:1. WCAG 2.1 AA requires a minimum ratio of 4.5:1 for normal text.", recommendation: "Change the button text to #1A1A1A or darken the background to #5B3BC4.", impact: "Affects 1 in 12 users with color vision deficiency and all screen reader users.", priority: "Immediate" },
    { id: "2", severity: "HIGH", category: "Conversion", title: "Hero CTA is placed below the fold on mobile viewport", description: "The primary 'Start Free Trial' CTA is not visible without scrolling on screens smaller than 375px wide, causing users to miss the conversion action.", recommendation: "Move the primary CTA above the hero image on mobile, or add a sticky CTA bar at the bottom of the viewport.", impact: "Estimated 20-35% reduction in mobile conversion rate.", priority: "High" },
    { id: "3", severity: "HIGH", category: "Usability", title: "Navigation menu lacks clear active state indication", description: "Users cannot identify which page they are currently viewing. No visual cues differentiate the current active nav item from inactive ones.", recommendation: "Add a bottom border, background highlight, or font weight change to the active navigation item.", impact: "Increases navigation errors and orientation issues, especially for new users.", priority: "High" },
    { id: "4", severity: "MEDIUM", category: "Visual", title: "Inconsistent spacing system across card components", description: "Card padding varies between 16px, 20px, and 24px across the page with no consistent pattern, creating visual noise.", recommendation: "Standardize to a 4px base spacing grid: 16px (sm), 20px (md), 24px (lg) for card padding.", impact: "Reduces perceived professionalism and design quality.", priority: "Medium" },
    { id: "5", severity: "LOW", category: "Typography", title: "Body text line-height below optimal readability range", description: "Current body text uses line-height: 1.4 which is below the recommended range of 1.5-1.6 for body copy.", recommendation: "Update body text line-height to 1.6 for improved readability.", impact: "Minor readability improvement, especially for longer content blocks.", priority: "Low" },
  ],
  recommendations: [
    { title: "Fix CTA contrast immediately", desc: "This is both a legal accessibility requirement and will directly improve conversion rates.", priority: "Immediate" },
    { title: "Implement a sticky mobile CTA", desc: "A bottom-fixed CTA bar on mobile can recover 15-25% of lost conversions.", priority: "High" },
    { title: "Add a trust signal section near the CTA", desc: "Adding social proof (testimonials, user count, logos) within 200px of the CTA boosts conversion by 20-40%.", priority: "High" },
    { title: "Standardize your spacing system", desc: "Implement a consistent 4px grid system. Consider adopting a CSS design token approach.", priority: "Medium" },
  ],
};

const severityConfig = {
  CRITICAL: { color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", icon: AlertTriangle },
  HIGH:     { color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: AlertTriangle },
  MEDIUM:   { color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: Info },
  LOW:      { color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", icon: Info },
} as const;

function ScoreGauge({ label, score, icon: Icon, color, bg }: { label: string; score: number; icon: any; color: string; bg: string }) {
  return (
    <div className={`rounded-2xl border p-5 ${bg} ${
      score >= 80 ? "border-green-500/20" : score >= 60 ? "border-amber-500/20" : "border-red-500/20"
    }`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
        <span className={`font-display text-3xl font-bold ${color}`}>{score}</span>
      </div>
      <div className="h-1.5 bg-white/20 rounded-full overflow-hidden mb-2">
        <div className={`h-full rounded-full ${color.replace("text-", "bg-")}`} style={{ width: `${score}%`, transition: "width 1s ease-in-out" }} />
      </div>
      <div className="text-sm font-medium text-foreground">{label}</div>
    </div>
  );
}

export default function AuditReportPage() {
  const [expandedFinding, setExpandedFinding] = useState<string | null>("1");

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
            <span>/</span>
            <Link href="/dashboard/history" className="hover:text-foreground transition-colors">History</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{reportData.name}</span>
          </div>
          <h1 className="font-display text-2xl font-bold mb-1">{reportData.name}</h1>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-sm text-green-500 font-medium">
              <CheckCircle className="w-4 h-4" /> Audit Complete
            </span>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-sm text-muted-foreground">Analyzed 2 hours ago</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-border rounded-xl hover:bg-secondary transition-colors">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_16px_rgba(108,71,255,0.3)] transition-all duration-200">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      {/* Overall Score Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-8 mb-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-1 text-center">
            <div className="text-white/70 text-sm mb-1">Overall UX Score</div>
            <div className="font-display text-7xl font-bold text-white">{reportData.scores.overall}</div>
            <div className="text-white/70 text-sm">/ 100</div>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium">
              <TrendingUp className="w-3 h-3" /> Above Average
            </div>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Visual Design", score: reportData.scores.visual, color: "text-violet-200", bg: "bg-violet-200/10", icon: Eye },
              { label: "Accessibility", score: reportData.scores.accessibility, color: "text-green-300", bg: "bg-green-300/10", icon: Shield },
              { label: "Usability", score: reportData.scores.usability, color: "text-amber-300", bg: "bg-amber-300/10", icon: MousePointer2 },
              { label: "Conversion", score: reportData.scores.conversion, color: "text-cyan-300", bg: "bg-cyan-300/10", icon: ArrowUpRight },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                  <span className={`font-display font-bold text-xl ${s.color}`}>{s.score}</span>
                </div>
                <div className="h-1 bg-white/20 rounded-full overflow-hidden mb-2">
                  <div className={`h-full rounded-full ${s.color.replace("text-", "bg-")}`} style={{ width: `${s.score}%` }} />
                </div>
                <div className="text-white/70 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Findings */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-display font-bold text-lg">
            Findings
            <span className="ml-2 text-sm font-normal text-muted-foreground">({reportData.findings.length} total)</span>
          </h2>
          {reportData.findings.map((finding) => {
            const config = severityConfig[finding.severity as keyof typeof severityConfig];
            const isExpanded = expandedFinding === finding.id;
            return (
              <div key={finding.id} className={`rounded-2xl border ${config.border} ${config.bg} overflow-hidden transition-all duration-200`}>
                <button
                  className="w-full flex items-start gap-4 p-5 text-left"
                  onClick={() => setExpandedFinding(isExpanded ? null : finding.id)}
                >
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${config.border} ${config.color} bg-background whitespace-nowrap mt-0.5`}>
                    {finding.severity}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-foreground leading-snug">{finding.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{finding.category} · Priority: {finding.priority}</div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform mt-0.5 ${isExpanded ? "rotate-180" : ""}`} />
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5 space-y-3 border-t border-border/50">
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 mt-3">Issue</div>
                      <p className="text-sm text-foreground leading-relaxed">{finding.description}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Recommendation</div>
                      <p className="text-sm text-foreground leading-relaxed">{finding.recommendation}</p>
                    </div>
                    <div className="rounded-xl bg-background/60 border border-border px-4 py-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Expected Impact</div>
                      <p className="text-sm text-foreground">{finding.impact}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Recommendations Sidebar */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-card border border-border p-5">
            <h2 className="font-display font-bold text-base mb-4">Action Plan</h2>
            <div className="space-y-3">
              {reportData.recommendations.map((rec, i) => (
                <div key={i} className="flex gap-3 p-3.5 rounded-xl bg-secondary/50">
                  <div className="w-6 h-6 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-600 text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground mb-0.5">{rec.title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{rec.desc}</div>
                    <div className={`inline-flex mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      rec.priority === "Immediate" ? "bg-red-500/10 text-red-500" :
                      rec.priority === "High" ? "bg-orange-500/10 text-orange-500" :
                      "bg-amber-500/10 text-amber-500"
                    }`}>{rec.priority}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Severity Summary */}
          <div className="rounded-2xl bg-card border border-border p-5">
            <h2 className="font-display font-bold text-base mb-4">Severity Breakdown</h2>
            <div className="space-y-2">
              {[
                { label: "Critical", count: 1, color: "bg-red-500", width: "20%" },
                { label: "High", count: 2, color: "bg-orange-500", width: "40%" },
                { label: "Medium", count: 1, color: "bg-amber-500", width: "20%" },
                { label: "Low", count: 1, color: "bg-blue-500", width: "20%" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <div className="w-16 text-xs text-muted-foreground">{s.label}</div>
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${s.color}`} style={{ width: s.width }} />
                  </div>
                  <div className="w-4 text-xs font-bold text-foreground text-right">{s.count}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
