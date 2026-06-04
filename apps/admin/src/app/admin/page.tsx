import { Users, Activity, CreditCard, Server, ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  { label: "Total Users", value: "14,592", change: "+12.5%", positive: true, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "MRR", value: "$42,850", change: "+8.2%", positive: true, icon: CreditCard, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Audits (30d)", value: "125,430", change: "+24.1%", positive: true, icon: Activity, color: "text-violet-600", bg: "bg-violet-600/10" },
  { label: "API Errors", value: "0.12%", change: "-0.05%", positive: true, icon: Server, color: "text-amber-500", bg: "bg-amber-500/10" },
];

export default function AdminOverview() {
  return (
    <div className="p-8 max-w-[1200px]">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold mb-1">System Overview</h1>
        <p className="text-sm text-muted-foreground">High-level metrics for UXAudit AI platform</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.positive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div className="font-display text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6 min-h-[300px]">
          <h2 className="font-display font-bold text-base mb-4">Recent Signups</h2>
          <div className="flex items-center justify-center h-[200px] text-sm text-muted-foreground border border-dashed border-border rounded-xl">
            [Chart Placeholder: Signups over last 7 days]
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 min-h-[300px]">
          <h2 className="font-display font-bold text-base mb-4">System Load (AI Engine)</h2>
          <div className="flex items-center justify-center h-[200px] text-sm text-muted-foreground border border-dashed border-border rounded-xl">
            [Chart Placeholder: Server load metrics]
          </div>
        </div>
      </div>
    </div>
  );
}
