"use client";

import React from "react";
import { 
  BarChart3, 
  FileCheck, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const stats = [
    { label: "Total Audits", value: "24", icon: FileCheck, trend: "+12% from last month" },
    { label: "Saved Reports", value: "18", icon: BookmarkIcon, trend: "+3 this week" },
    { label: "Average Score", value: "82/100", icon: TrendingUp, trend: "+5% improvement" },
    { label: "Hours Saved", value: "45h", icon: Clock, trend: "Estimated AI time saved" },
  ];

  const recentAudits = [
    { id: "1", title: "Landing Page Redesign", date: "2 hours ago", score: 85, status: "completed" },
    { id: "2", title: "Checkout Flow UX", date: "Yesterday", score: 72, status: "completed" },
    { id: "3", title: "Mobile App Onboarding", date: "3 days ago", score: 91, status: "completed" },
    { id: "4", title: "Pricing Page", date: "Last week", score: 68, status: "completed" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-12">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
              Welcome back
            </h1>
            <p className="text-muted-foreground text-lg">
              Here's an overview of your AI UX Audits.
            </p>
          </div>
          <Link 
            href="/audit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-xl hover:bg-foreground/90 transition-all shadow-glow hover:shadow-glow-lg"
          >
            <Sparkles size={18} />
            <span>New Audit</span>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-card transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-violet-500/10 rounded-xl">
                  <stat.icon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
              </div>
              <h3 className="text-3xl font-display font-semibold mb-1">{stat.value}</h3>
              <p className="text-muted-foreground font-medium mb-3">{stat.label}</p>
              <p className="text-xs text-muted-foreground/70">{stat.trend}</p>
            </div>
          ))}
        </motion.div>

        {/* Recent Audits */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-semibold">Recent Audits</h2>
            <Link href="/audit" className="text-sm text-violet-600 dark:text-violet-400 hover:underline font-medium">
              View all
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentAudits.map((audit) => (
              <Link 
                key={audit.id} 
                href={`/audit/${audit.id}`}
                className="group p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-card transition-all block"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {audit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{audit.date}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center justify-center
                    ${audit.score >= 80 ? 'bg-emerald-500/10 text-emerald-600' : 
                      audit.score >= 60 ? 'bg-amber-500/10 text-amber-600' : 
                      'bg-red-500/10 text-red-600'}
                  `}>
                    {audit.score} / 100
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm mt-6 pt-4 border-t border-border">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <BarChart3 size={16} /> Full Report Available
                  </span>
                  <span className="text-violet-600 dark:text-violet-400 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Audit <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// Temporary icon component for Bookmark
function BookmarkIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}
