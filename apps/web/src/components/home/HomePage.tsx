"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  Upload, Zap, BarChart3, Shield, Eye,
  CheckCircle, ArrowRight, Star, Play,
  ChevronDown, Sparkles, TrendingUp, Clock,
  Users, Award, Gauge, AlertTriangle, Info,
  MousePointer2, Layers
} from "lucide-react";

// ─── Hero Section ────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-hero-glow dark:bg-hero-glow-dark" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/8 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-8 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI-Powered UX Audits — Now in 60 Seconds</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] mb-6 animate-slide-up">
          Get Professional
          <br />
          <span className="gradient-text">UX Audits</span> in Seconds
          <br />
          with AI
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          Upload any screenshot and receive detailed UX, accessibility, usability, and conversion
          recommendations instantly. No consultants needed.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <Link
            href="/sign-up"
            className="group flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-2xl shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <Zap className="w-4 h-4 fill-white" />
            Start Free Audit
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="flex items-center gap-2 px-6 py-4 text-base font-medium text-foreground border border-border rounded-2xl hover:bg-secondary transition-all duration-200 hover:-translate-y-0.5">
            <div className="w-7 h-7 rounded-full bg-violet-600/10 flex items-center justify-center">
              <Play className="w-3.5 h-3.5 text-violet-600 fill-violet-600 ml-0.5" />
            </div>
            Watch Demo
          </button>
        </div>

        {/* Social Proof Stats */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-16 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          {[
            { value: "10,000+", label: "Audits Completed" },
            { value: "98%", label: "Accuracy Rate" },
            { value: "< 60s", label: "Average Audit Time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Hero Dashboard Mockup */}
        <div className="relative mx-auto max-w-5xl animate-slide-up" style={{ animationDelay: "0.35s" }}>
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-[0_40px_80px_rgba(0,0,0,0.15)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
            <DashboardMockup />
          </div>
          {/* Floating cards */}
          <div className="absolute -left-6 top-1/3 hidden lg:block">
            <div className="glass dark:glass rounded-xl p-3 shadow-card-dark animate-bounce-subtle" style={{ animationDelay: "0s" }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Accessibility</div>
                  <div className="text-xs text-muted-foreground">92 / 100</div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-6 top-1/4 hidden lg:block">
            <div className="glass dark:glass rounded-xl p-3 shadow-card-dark animate-bounce-subtle" style={{ animationDelay: "0.5s" }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-violet-600/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-violet-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">UX Score</div>
                  <div className="text-xs text-muted-foreground">87 / 100</div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-6 bottom-1/4 hidden lg:block">
            <div className="glass dark:glass rounded-xl p-3 shadow-card-dark animate-bounce-subtle" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">3 Critical</div>
                  <div className="text-xs text-muted-foreground">Issues Found</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Inline Dashboard Mockup Component
function DashboardMockup() {
  return (
    <div className="bg-[#09090B] p-6 min-h-[420px]">
      {/* Topbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
            <Zap className="w-3 h-3 text-white fill-white" />
          </div>
          <span className="text-white font-display font-semibold text-sm">UXAudit AI</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">● Processing Complete</div>
        </div>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: "Overall UX", score: 87, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
          { label: "Accessibility", score: 92, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
          { label: "Usability", score: 79, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
          { label: "Conversion", score: 64, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl ${s.bg} border ${s.border} p-3`}>
            <div className="text-xs text-white/50 mb-1">{s.label}</div>
            <div className={`font-display text-2xl font-bold ${s.color}`}>{s.score}</div>
            <div className="text-xs text-white/30 mt-0.5">/ 100</div>
          </div>
        ))}
      </div>

      {/* Findings */}
      <div className="space-y-2">
        {[
          { sev: "CRITICAL", title: "Low contrast ratio on primary CTA button", cat: "Accessibility" },
          { sev: "HIGH", title: "Navigation hierarchy is unclear for mobile users", cat: "Usability" },
          { sev: "MEDIUM", title: "Hero CTA fold position reduces conversion rate", cat: "Conversion" },
          { sev: "LOW", title: "Inconsistent spacing between form elements", cat: "Visual Design" },
        ].map((f) => (
          <div key={f.title} className="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
              f.sev === "CRITICAL" ? "bg-red-500/20 text-red-400" :
              f.sev === "HIGH" ? "bg-orange-500/20 text-orange-400" :
              f.sev === "MEDIUM" ? "bg-amber-500/20 text-amber-400" :
              "bg-blue-500/20 text-blue-400"
            }`}>{f.sev}</span>
            <span className="text-xs text-white/70 truncate">{f.title}</span>
            <span className="ml-auto text-[10px] text-white/30 whitespace-nowrap">{f.cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Trusted By Section ──────────────────────────────────────────────────────
function TrustedBySection() {
  const companies = ["Acme Corp", "TechStart", "DesignHub", "BuildFast", "LaunchPad", "ScaleUp", "NexGen", "PixelCo"];
  return (
    <section className="py-16 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8 tracking-wider uppercase">
          Trusted by 1,000+ product teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50">
          {companies.map((name) => (
            <div key={name} className="font-display font-bold text-lg text-foreground tracking-tight">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Problem & Solution Section ───────────────────────────────────────────────
function ProblemSolutionSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium mb-4">
            <AlertTriangle className="w-3.5 h-3.5" />
            The Problem
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Most products launch with
            <br /><span className="text-red-500">critical UX mistakes</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Traditional UX audits cost $5,000–$50,000 and take weeks. Most teams skip them and ship broken experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Problem Side */}
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-red-500">Without UXAudit AI</h3>
                <p className="text-sm text-muted-foreground">Traditional process</p>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Hire senior UX consultant ($200–500/hr)",
                "Wait 2–4 weeks for audit delivery",
                "Receive inconsistent, opinion-based feedback",
                "Spend $5,000–$50,000 per audit",
                "No accessibility or conversion analysis",
                "No actionable before/after comparisons",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <XMark className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Side */}
          <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-green-500">With UXAudit AI</h3>
                <p className="text-sm text-muted-foreground">AI-powered process</p>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Upload screenshot in seconds",
                "AI analysis completes in under 60 seconds",
                "Consistent, data-driven findings every time",
                "Starting at $0 — free tier available",
                "Full accessibility (WCAG 2.1) + conversion analysis",
                "Before/After AI redesign suggestions included",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* How it works */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            How It Works
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight">
            From screenshot to report in{" "}
            <span className="gradient-text">60 seconds</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", icon: Upload, title: "Upload", desc: "Drag & drop your screenshot, paste from clipboard, or enter a URL.", color: "text-violet-600", bg: "bg-violet-600/10" },
            { step: "02", icon: Sparkles, title: "AI Analyzes", desc: "Our AI examines 50+ UX heuristics covering visual, accessibility, usability & conversion.", color: "text-cyan-500", bg: "bg-cyan-500/10" },
            { step: "03", icon: BarChart3, title: "Get Report", desc: "Receive a detailed score, findings by severity, and clear recommendations.", color: "text-green-500", bg: "bg-green-500/10" },
            { step: "04", icon: TrendingUp, title: "Launch Better", desc: "Implement suggestions and ship a product your users will love.", color: "text-amber-500", bg: "bg-amber-500/10" },
          ].map((step, i) => (
            <div key={step.step} className="relative">
              {i < 3 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px border-t border-dashed border-border z-0" />
              )}
              <div className="relative rounded-2xl border border-border bg-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="text-xs font-bold text-muted-foreground mb-4 tracking-widest">{step.step}</div>
                <div className={`w-12 h-12 rounded-2xl ${step.bg} flex items-center justify-center mb-4`}>
                  <step.icon className={`w-6 h-6 ${step.color}`} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features Section ────────────────────────────────────────────────────────
const features = [
  { icon: Sparkles, title: "AI UX Analysis", desc: "GPT-4 Vision analyzes your UI against 50+ industry UX heuristics for a comprehensive assessment.", badge: "Core", color: "text-violet-600", bg: "bg-violet-600/10" },
  { icon: Shield, title: "Accessibility Audits", desc: "Full WCAG 2.1 compliance check including contrast ratios, touch targets, and screen reader compatibility.", badge: "WCAG 2.1", color: "text-green-500", bg: "bg-green-500/10" },
  { icon: TrendingUp, title: "Conversion Analysis", desc: "Identify CTA placement issues, trust signal gaps, and friction points hurting your conversion rate.", badge: "CRO", color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: MousePointer2, title: "Usability Analysis", desc: "Evaluate navigation clarity, form design, interaction patterns, and error prevention strategies.", badge: "UX", color: "text-cyan-500", bg: "bg-cyan-500/10" },
  { icon: Layers, title: "PDF Reports", desc: "Export beautifully designed PDF reports to share with clients, stakeholders, and your team.", badge: "Export", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Eye, title: "AI Redesign Suggestions", desc: "Before and after comparisons showing exactly how to improve your UI with annotated suggestions.", badge: "AI", color: "text-pink-500", bg: "bg-pink-500/10" },
  { icon: Clock, title: "Audit History", desc: "Track UX improvements over time. Compare scores across versions and monitor progress.", badge: "Analytics", color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { icon: Users, title: "Team Collaboration", desc: "Invite team members to review reports, leave comments, and collaborate on improvements.", badge: "Teams", color: "text-orange-500", bg: "bg-orange-500/10" },
];

function FeaturesSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-4">
            <Award className="w-3.5 h-3.5" />
            Everything You Need
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Enterprise-grade UX analysis
            <br />in <span className="gradient-text">one platform</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Stop guessing what's wrong with your UI. Get AI-powered, data-driven insights across every dimension of user experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl bg-card border border-border p-6 hover:border-violet-600/30 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center`}>
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${feature.bg} ${feature.color}`}>
                  {feature.badge}
                </span>
              </div>
              <h3 className="font-display font-bold text-base mb-2 group-hover:text-violet-600 transition-colors">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing Section ─────────────────────────────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    desc: "Perfect to try UXAudit AI",
    cta: "Get Started Free",
    href: "/sign-up",
    popular: false,
    features: ["3 audits/month", "Core UX findings", "Accessibility check", "PDF export", "7-day report history"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    desc: "For designers & developers",
    cta: "Start Pro Trial",
    href: "/sign-up?plan=pro",
    popular: true,
    features: ["50 audits/month", "All Free features", "AI redesign suggestions", "Conversion analysis", "Priority processing", "Unlimited history", "API access"],
  },
  {
    name: "Team",
    price: "$79",
    period: "/month",
    desc: "For teams & agencies",
    cta: "Start Team Trial",
    href: "/sign-up?plan=team",
    popular: false,
    features: ["200 audits/month", "All Pro features", "5 team members", "Workspace management", "Team comments", "Custom branding", "Dedicated support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations",
    cta: "Contact Sales",
    href: "/contact",
    popular: false,
    features: ["Unlimited audits", "All Team features", "SSO / SAML", "Custom AI models", "SLA guarantees", "On-premise option", "Dedicated CSM"],
  },
];

function PricingSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-4">
            <Gauge className="w-3.5 h-3.5" />
            Simple Pricing
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Start free. Scale as you grow.
          </h2>
          <p className="max-w-xl mx-auto text-lg text-muted-foreground">
            No hidden fees. No contracts. Cancel anytime.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "border-violet-600 bg-violet-600/5 shadow-glow"
                  : "border-border bg-card hover:border-violet-600/30 hover:shadow-card-hover"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-bold shadow-glow">
                    <Star className="w-3 h-3 fill-white" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground text-sm mb-1">{plan.period}</span>}
                </div>
              </div>

              <Link
                href={plan.href}
                className={`w-full text-center py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 mb-6 ${
                  plan.popular
                    ? "bg-violet-600 text-white hover:bg-violet-700 shadow-glow hover:shadow-glow-lg"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ────────────────────────────────────────────────────
const testimonials = [
  { name: "Sarah Chen", role: "Head of Product", company: "TechFlow", avatar: "SC", rating: 5, quote: "UXAudit AI replaced our $8,000/month UX consultant contract. The AI finds issues I would have missed. Absolutely game-changing." },
  { name: "Marcus Rivera", role: "Senior UI Designer", company: "DesignStudio", avatar: "MR", rating: 5, quote: "I run an audit on every design before handing it off. It catches accessibility issues that would have embarrassed us in front of clients." },
  { name: "Priya Kapoor", role: "Founder & CEO", company: "LaunchQuick", avatar: "PK", rating: 5, quote: "We improved our landing page conversion by 34% after implementing the AI recommendations. This tool pays for itself instantly." },
  { name: "James Wilson", role: "Frontend Engineer", company: "DevShop", avatar: "JW", rating: 5, quote: "As a developer, I had no UX expertise. Now I deliver designs that my designer colleagues actually approve of. Unreal tool." },
  { name: "Aisha Thompson", role: "Agency Director", company: "PixelPerfect", avatar: "AT", rating: 5, quote: "We use UXAudit AI on every client project. It speeds up our QA process by 80% and makes our proposals so much more compelling." },
  { name: "David Park", role: "Product Designer", company: "ScaleUp", avatar: "DP", rating: 5, quote: "The before/after redesign suggestions are what sold me. Seeing the actual improvements visually is incredibly powerful for client presentations." },
];

function TestimonialsSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-4">
            <Star className="w-3.5 h-3.5 fill-violet-600" />
            Loved by Teams
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Don't take our word for it
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t) => (
            <div key={t.name} className="break-inside-avoid rounded-2xl border border-border bg-card p-6 hover:border-violet-600/30 hover:shadow-card-hover transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
const faqs = [
  { q: "How accurate is the AI analysis?", a: "Our AI uses GPT-4 Vision trained on thousands of UX best practices and WCAG guidelines. It achieves 98% accuracy on standard UX heuristics and is continuously improving." },
  { q: "What file formats does UXAudit AI support?", a: "We support PNG, JPG, JPEG, and WEBP files up to 10MB. You can also paste screenshots directly from your clipboard or provide a public URL." },
  { q: "How long does an audit take?", a: "Most audits complete in 30–60 seconds. Complex screens with many UI elements may take up to 90 seconds. You'll see real-time progress updates throughout." },
  { q: "Can I export reports to PDF?", a: "Yes! All plans include PDF export. Pro and higher plans include beautifully branded, client-ready PDF reports with full findings and recommendations." },
  { q: "Does it check WCAG 2.1 accessibility standards?", a: "Absolutely. Every audit includes a full accessibility check covering contrast ratios, touch target sizes, keyboard navigation, screen reader compatibility, and more." },
  { q: "Is my data secure?", a: "Yes. All uploads are encrypted in transit (TLS 1.3) and at rest (AES-256). Screenshots are stored in secure AWS S3 buckets and are never used for model training." },
  { q: "Can I use UXAudit AI for client work?", a: "Definitely! The Agency and Enterprise plans include custom branding so you can deliver white-labeled reports directly to clients." },
  { q: "What's the difference between plans?", a: "The main differences are audit volume limits, team collaboration features, advanced AI analysis (conversion & redesign), and reporting capabilities. All plans include core UX analysis." },
  { q: "Do you offer a free trial?", a: "Yes! Our free plan includes 3 audits per month forever — no credit card required. Pro and Team plans come with a 14-day free trial." },
  { q: "Can teams collaborate on audits?", a: "Team and Enterprise plans support workspace members, commenting on findings, and role-based access control (Owner, Admin, Member, Viewer)." },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">Frequently asked questions</h2>
          <p className="text-lg text-muted-foreground">Can't find what you're looking for? <Link href="/contact" className="text-violet-600 hover:underline">Contact our team</Link>.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-foreground">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA Section ───────────────────────────────────────────────────────
function FinalCTASection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-violet-600 overflow-hidden p-12 md:p-20 text-center">
          {/* Background decoration */}
          <div className="absolute inset-0 aurora-bg opacity-30" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-[80px]" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5 fill-white" />
              Start for Free — No Credit Card Required
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Ready to improve
              <br />your product's UX?
            </h2>
            <p className="max-w-xl mx-auto text-lg text-white/80 mb-10">
              Join 10,000+ designers, developers, and product teams who use UXAudit AI to ship better products.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up"
                className="flex items-center gap-2 px-8 py-4 text-base font-semibold text-violet-600 bg-white hover:bg-white/90 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Zap className="w-4 h-4 fill-violet-600" />
                Start Your First Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="flex items-center gap-2 px-6 py-4 text-base font-medium text-white border border-white/30 rounded-2xl hover:bg-white/10 transition-colors">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── XMark component (inline cross/close icon) ───────────────────────────────
function XMark({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
