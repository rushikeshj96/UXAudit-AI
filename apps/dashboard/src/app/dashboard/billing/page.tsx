import Link from "next/link";
import {
  CreditCard, Zap, CheckCircle, Download,
  ArrowRight, TrendingUp, AlertCircle, ExternalLink
} from "lucide-react";

const invoices = [
  { id: "INV-001", date: "Jun 1, 2026", amount: "$0.00", status: "PAID", plan: "Free" },
  { id: "INV-002", date: "May 1, 2026", amount: "$0.00", status: "PAID", plan: "Free" },
  { id: "INV-003", date: "Apr 1, 2026", amount: "$0.00", status: "PAID", plan: "Free" },
];

const plans = [
  {
    name: "Free",
    price: "$0/month",
    current: true,
    limits: [
      { label: "Audits", used: 3, total: 3, pct: 100 },
      { label: "Storage", used: 45, total: 500, pct: 9, unit: "MB" },
    ],
    features: ["3 audits/month", "Core UX analysis", "PDF export", "7-day history"],
  },
  {
    name: "Pro",
    price: "$29/month",
    current: false,
    highlight: true,
    limits: [],
    features: ["50 audits/month", "AI redesign suggestions", "Conversion analysis", "Unlimited history", "API access"],
  },
  {
    name: "Team",
    price: "$79/month",
    current: false,
    limits: [],
    features: ["200 audits/month", "5 team members", "Custom branding", "Dedicated support"],
  },
];

export default function BillingPage() {
  return (
    <div className="p-8 max-w-[1000px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold mb-1">Billing & Plans</h1>
        <p className="text-sm text-muted-foreground">Manage your subscription, usage, and payment details.</p>
      </div>

      {/* Current Plan Card */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <p className="font-semibold text-foreground mb-0.5">You're on the <span className="text-amber-500">Free Plan</span></p>
            <p className="text-sm text-muted-foreground">You've used all 3 monthly audits. Upgrade to continue auditing.</p>
          </div>
        </div>
        <Link href="#upgrade" className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_16px_rgba(108,71,255,0.3)] transition-all duration-200 hover:-translate-y-0.5">
          <Zap className="w-4 h-4 fill-white" /> Upgrade Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Usage */}
      <div className="rounded-2xl border border-border bg-card p-6 mb-6">
        <h2 className="font-display font-bold text-base mb-5">Current Usage</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { label: "Audits this month", used: 3, total: 3, pct: 100, warn: true },
            { label: "Storage used", used: "45 MB", total: "500 MB", pct: 9, warn: false },
            { label: "Team members", used: 1, total: 1, pct: 100, warn: true },
            { label: "PDF exports", used: 2, total: 5, pct: 40, warn: false },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">{item.label}</span>
                <span className={`font-semibold ${item.warn ? "text-amber-500" : "text-foreground"}`}>
                  {item.used} / {item.total}
                </span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${item.warn ? "bg-amber-500" : "bg-violet-600"}`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan Comparison */}
      <div id="upgrade" className="rounded-2xl border border-border bg-card p-6 mb-6">
        <h2 className="font-display font-bold text-base mb-2">Upgrade Your Plan</h2>
        <p className="text-sm text-muted-foreground mb-6">Get more audits, advanced AI features, and team collaboration.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-5 transition-all duration-300 ${
                plan.current
                  ? "border-border bg-secondary/30"
                  : plan.highlight
                  ? "border-violet-600 bg-violet-600/5 shadow-[0_0_20px_rgba(108,71,255,0.15)]"
                  : "border-border hover:border-violet-600/20 hover:-translate-y-0.5"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-violet-600 text-white text-xs font-bold">
                  Recommended
                </div>
              )}
              {plan.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-secondary border border-border text-foreground text-xs font-bold">
                  Current Plan
                </div>
              )}
              <h3 className="font-display font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-xl font-bold text-foreground mb-4">{plan.price}</p>
              <ul className="space-y-2 mb-5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  plan.highlight
                    ? "bg-violet-600 text-white hover:bg-violet-700"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}>
                  Upgrade to {plan.name}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="rounded-2xl border border-border bg-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-base">Payment Method</h2>
          <button className="text-sm text-violet-600 font-medium hover:text-violet-700 transition-colors">+ Add Card</button>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-secondary/30">
          <div className="w-12 h-8 rounded-md bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">No payment method added</p>
            <p className="text-xs text-muted-foreground">Add a card to upgrade to a paid plan</p>
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-display font-bold text-base">Billing History</h2>
        </div>
        <div className="divide-y divide-border">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center gap-4 px-6 py-4 hover:bg-secondary/30 transition-colors">
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">{inv.id}</div>
                <div className="text-xs text-muted-foreground">{inv.date} · {inv.plan} Plan</div>
              </div>
              <div className="text-sm font-semibold text-foreground">{inv.amount}</div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">{inv.status}</span>
              <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
