import Link from "next/link";
import {
  Sparkles, Shield, TrendingUp, MousePointer2,
  FileText, Eye, Clock, Users, Zap, ArrowRight,
  CheckCircle, BarChart3, Gauge, Lock, Globe
} from "lucide-react";

const featureCategories = [
  {
    id: "ai-analysis",
    badge: "Core",
    badgeColor: "text-violet-600 bg-violet-600/10",
    icon: Sparkles,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-600/10",
    title: "AI UX Analysis",
    headline: "50+ heuristics checked by GPT-4 Vision",
    description:
      "Upload any screenshot and our AI instantly evaluates it across visual hierarchy, typography, spacing, color usage, and content clarity — generating structured, prioritized findings.",
    bullets: [
      "Analyzes layout, spacing, and visual weight",
      "Evaluates typography scale and readability",
      "Checks color contrast and visual hierarchy",
      "Identifies inconsistencies and design debt",
      "Provides severity-ranked findings list",
    ],
  },
  {
    id: "accessibility",
    badge: "WCAG 2.1",
    badgeColor: "text-green-600 bg-green-500/10",
    icon: Shield,
    iconColor: "text-green-600",
    iconBg: "bg-green-500/10",
    title: "Accessibility Audits",
    headline: "WCAG 2.1 AA/AAA compliance in seconds",
    description:
      "Every audit includes a dedicated accessibility pass covering all major WCAG criteria — identifying violations that could exclude users or expose legal liability.",
    bullets: [
      "Color contrast ratio analysis (AA & AAA)",
      "Touch target size validation (≥ 44×44px)",
      "Keyboard navigation path evaluation",
      "Readability and cognitive load scoring",
      "Screen reader landmark structure review",
    ],
  },
  {
    id: "conversion",
    badge: "CRO",
    badgeColor: "text-amber-600 bg-amber-500/10",
    icon: TrendingUp,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-500/10",
    title: "Conversion Optimization",
    headline: "Find what's killing your conversion rate",
    description:
      "Our AI evaluates your UI through the lens of conversion science — identifying friction, poor CTA placement, missing trust signals, and decision-making barriers.",
    bullets: [
      "CTA visibility and fold position analysis",
      "Trust signal gap identification",
      "Attention flow and F-pattern evaluation",
      "Decision friction and cognitive overload",
      "Form abandonment risk scoring",
    ],
  },
  {
    id: "usability",
    badge: "UX",
    badgeColor: "text-cyan-600 bg-cyan-500/10",
    icon: MousePointer2,
    iconColor: "text-cyan-600",
    iconBg: "bg-cyan-500/10",
    title: "Usability Analysis",
    headline: "Evaluate navigation, forms, and interactions",
    description:
      "Based on Nielsen's 10 usability heuristics, our AI evaluates how intuitive and error-resistant your interface is for first-time and returning users.",
    bullets: [
      "Navigation clarity and information architecture",
      "Form design and error prevention",
      "Feedback and system status visibility",
      "Consistency and standards adherence",
      "Help and error recovery mechanisms",
    ],
  },
  {
    id: "reports",
    badge: "Export",
    badgeColor: "text-blue-600 bg-blue-500/10",
    icon: FileText,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-500/10",
    title: "PDF Reports",
    headline: "Client-ready reports in one click",
    description:
      "Generate beautifully branded PDF reports containing the full audit — scores, findings, annotated screenshots, and actionable recommendations — ready to share with stakeholders.",
    bullets: [
      "Branded PDF with your or client's logo",
      "Full findings with severity and priority",
      "Score visualizations and trend charts",
      "Actionable next steps section",
      "Shareable public link option",
    ],
  },
  {
    id: "redesign",
    badge: "AI",
    badgeColor: "text-pink-600 bg-pink-500/10",
    icon: Eye,
    iconColor: "text-pink-600",
    iconBg: "bg-pink-500/10",
    title: "AI Redesign Suggestions",
    headline: "Before & after visual improvement previews",
    description:
      "Go beyond text recommendations. Our AI generates annotated before/after comparisons showing the specific UI improvements it recommends, making it trivial to communicate changes to your team.",
    bullets: [
      "Annotated before/after screenshots",
      "Visual improvement overlays",
      "Specific component-level suggestions",
      "Improvement impact estimates",
      "Priority-ordered change list",
    ],
  },
];

const additionalFeatures = [
  { icon: Clock, title: "Audit History", desc: "Track UX improvements across versions over time.", color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { icon: Users, title: "Team Collaboration", desc: "Invite members and comment on findings together.", color: "text-orange-500", bg: "bg-orange-500/10" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "See trends in scores, issues, and improvements.", color: "text-violet-600", bg: "bg-violet-600/10" },
  { icon: Lock, title: "Enterprise Security", desc: "AES-256 encryption at rest, TLS 1.3 in transit.", color: "text-green-600", bg: "bg-green-500/10" },
  { icon: Globe, title: "API Access", desc: "Automate audits from your CI/CD pipeline via REST.", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Gauge, title: "Priority Processing", desc: "Pro+ plans get fast-track AI processing queues.", color: "text-amber-500", bg: "bg-amber-500/10" },
];

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(108,71,255,0.15),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Everything You Need
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Every tool to ship{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-500">
              better UX
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10">
            UXAudit AI combines AI vision analysis, WCAG accessibility checking, conversion science,
            and usability heuristics into one seamless platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/sign-up"
              className="flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_20px_rgba(108,71,255,0.35)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Zap className="w-4 h-4 fill-white" />
              Start Free — No Credit Card
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-border rounded-xl hover:bg-secondary transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Deep Dives */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {featureCategories.map((feature, i) => (
            <div
              key={feature.id}
              id={feature.id}
              className={`grid md:grid-cols-2 gap-12 items-center rounded-3xl border border-border bg-card p-10 hover:border-violet-600/20 transition-all duration-300 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Text */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-11 h-11 rounded-2xl ${feature.iconBg} flex items-center justify-center`}>
                    <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${feature.badgeColor}`}>
                    {feature.badge}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight mb-2">{feature.title}</h2>
                <p className={`font-semibold text-lg mb-4 ${feature.iconColor}`}>{feature.headline}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">{feature.description}</p>
                <ul className="space-y-2.5">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm text-foreground">
                      <CheckCircle className={`w-4 h-4 ${feature.iconColor} mt-0.5 flex-shrink-0`} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Mockup */}
              <div className={`rounded-2xl ${feature.iconBg} border border-opacity-20 p-8 min-h-[280px] flex items-center justify-center`}
                style={{ borderColor: `currentColor` }}>
                <div className="text-center">
                  <div className={`w-20 h-20 rounded-3xl ${feature.iconBg} border-2 flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <feature.icon className={`w-10 h-10 ${feature.iconColor}`} />
                  </div>
                  <p className={`font-display font-bold text-lg ${feature.iconColor}`}>{feature.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{feature.headline}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-24 bg-secondary/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              And much more
            </h2>
            <p className="text-muted-foreground text-lg">
              Built for teams that care about shipping quality products.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {additionalFeatures.map((f) => (
              <div key={f.title} className="rounded-2xl bg-card border border-border p-6 hover:border-violet-600/20 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-display font-bold text-base mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight mb-5">
            Ready to start auditing?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join 10,000+ teams using UXAudit AI to ship better, more accessible products.
          </p>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-2xl shadow-[0_0_20px_rgba(108,71,255,0.4)] hover:-translate-y-1 transition-all duration-300"
          >
            <Zap className="w-4 h-4 fill-white" />
            Start Your First Audit Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-sm text-muted-foreground mt-4">3 free audits/month · No credit card required</p>
        </div>
      </section>
    </div>
  );
}
