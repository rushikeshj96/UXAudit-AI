"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Download, 
  Share2, 
  Copy, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Eye,
  MousePointerClick,
  Smartphone,
  Palette,
  Accessibility,
  Sparkles
} from "lucide-react";

interface AuditResultCardProps {
  scores: {
    overall: number;
    visual: number;
    accessibility: number;
    usability: number;
    conversion: number;
  };
}

export const AuditResultCard = ({ scores }: AuditResultCardProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500";
    if (score >= 60) return "text-amber-500";
    return "text-red-500";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 60) return "bg-amber-500";
    return "bg-red-500";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-emerald-500 to-emerald-400";
    if (score >= 60) return "from-amber-500 to-amber-400";
    return "from-red-500 to-red-400";
  };

  const metrics = [
    { label: "Visual Hierarchy", score: scores.visual, icon: Eye },
    { label: "Accessibility", score: scores.accessibility, icon: Accessibility },
    { label: "Usability", score: scores.usability, icon: MousePointerClick },
    { label: "Conversion", score: scores.conversion, icon: Palette },
  ];

  const recommendations = [
    { priority: "critical", title: "Low Contrast Text", desc: "The primary button text fails WCAG AA contrast requirements. Increase contrast ratio to at least 4.5:1.", icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" },
    { priority: "high", title: "Unclear Call-to-Action", desc: "There are multiple competing primary buttons on the screen. Reduce to a single clear primary CTA.", icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" },
    { priority: "medium", title: "Touch Target Size", desc: "Navigation links are too close together for mobile devices. Increase spacing to at least 44px.", icon: Smartphone, color: "text-blue-500", bg: "bg-blue-500/10" },
    { priority: "low", title: "Good Visual Alignment", desc: "Excellent use of the 8pt grid system. Elements feel cohesive and well-structured.", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="w-full bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
      {/* Header Actions */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex space-x-1 bg-secondary p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === "overview" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab("details")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === "details" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            Deep Dive
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors tooltip" title="Copy to clipboard">
            <Copy size={18} />
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors" title="Share report">
            <Share2 size={18} />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
            <Download size={16} />
            PDF
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Main Score Area */}
        <div className="flex flex-col md:flex-row gap-8 mb-10">
          <div className="flex-1 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-secondary" />
                <motion.circle 
                  cx="96" cy="96" r="88" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                  fill="transparent" 
                  strokeDasharray={2 * Math.PI * 88}
                  initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - scores.overall / 100) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`${getScoreColor(scores.overall)} drop-shadow-[0_0_12px_rgba(var(--color-violet-500),0.3)]`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="text-5xl font-display font-bold"
                >
                  {scores.overall}
                </motion.span>
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">UX Score</span>
              </div>
            </div>
          </div>
          
          <div className="flex-[2] grid grid-cols-2 gap-4">
            {metrics.map((metric, idx) => (
              <motion.div 
                key={metric.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="p-4 rounded-xl border border-border bg-card shadow-sm"
              >
                <div className="flex items-center gap-2 mb-3">
                  <metric.icon size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">{metric.label}</span>
                </div>
                <div className="flex items-end justify-between mb-2">
                  <span className="text-2xl font-bold">{metric.score}</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.score}%` }}
                    transition={{ duration: 1, delay: 0.5 + idx * 0.1, ease: "easeOut" }}
                    className={`h-full ${getScoreBg(metric.score)}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-4">
          <h3 className="text-lg font-display font-semibold mb-4">Key Findings & Recommendations</h3>
          {recommendations.map((rec, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + idx * 0.1 }}
              className="flex gap-4 p-4 rounded-xl border border-border hover:bg-secondary/50 transition-colors"
            >
              <div className={`p-2 rounded-lg h-fit shrink-0 ${rec.bg}`}>
                <rec.icon size={20} className={rec.color} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-semibold text-foreground">{rec.title}</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${rec.bg} ${rec.color}`}>
                    {rec.priority}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{rec.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Footer prompt */}
      <div className="p-4 bg-violet-500/5 border-t border-border flex items-center justify-between text-sm">
        <span className="text-violet-600 dark:text-violet-400 font-medium flex items-center gap-2">
          <Sparkles size={16} /> Need help fixing these? Ask the AI below!
        </span>
        <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors font-medium">
          <RefreshCw size={14} /> Re-run Audit
        </button>
      </div>
    </div>
  );
};
