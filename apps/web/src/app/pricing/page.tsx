import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CheckCircle, Star, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — UXAudit AI",
  description: "Simple, transparent pricing for every team. Start free, scale as you grow.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    desc: "Perfect for getting started",
    cta: "Get Started Free",
    href: "/sign-up",
    popular: false,
    features: [
      "3 audits / month",
      "Core UX analysis",
      "Accessibility check (WCAG 2.1)",
      "PDF export",
      "7-day report history",
      "Email support",
    ],
    missing: ["AI redesign suggestions", "Conversion analysis", "API access", "Team members"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    desc: "For individual designers & developers",
    cta: "Start 14-Day Trial",
    href: "/sign-up?plan=pro",
    popular: true,
    features: [
      "50 audits / month",
      "All Free features",
      "AI redesign suggestions",
      "Conversion optimization analysis",
      "Unlimited report history",
      "Priority AI processing",
      "API access",
      "Priority email support",
    ],
    missing: ["Team members", "Custom branding"],
  },
  {
    name: "Team",
    price: "$79",
    period: "/month",
    desc: "For teams and agencies",
    cta: "Start 14-Day Trial",
    href: "/sign-up?plan=team",
    popular: false,
    features: [
      "200 audits / month",
      "All Pro features",
      "5 team members",
      "Workspace management",
      "Team commenting",
      "Custom report branding",
      "Dedicated Slack support",
    ],
    missing: ["SSO / SAML", "On-premise"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations",
    cta: "Contact Sales",
    href: "/contact",
    popular: false,
    features: [
      "Unlimited audits",
      "All Team features",
      "Unlimited team members",
      "SSO / SAML",
      "Custom AI fine-tuning",
      "SLA guarantee (99.9%)",
      "On-premise deployment",
      "Dedicated Customer Success Manager",
    ],
    missing: [],
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(108,71,255,0.12),transparent)]" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5 fill-violet-600" />
              Simple, Transparent Pricing
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-5">
              Start free.{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-500">
                Scale as you grow.
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              No hidden fees. No contracts. Cancel anytime. 14-day free trial on paid plans.
            </p>
          </div>
        </section>

        {/* Plans */}
        <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "border-violet-600 bg-violet-600/5 shadow-[0_0_30px_rgba(108,71,255,0.2)]"
                    : "border-border bg-card hover:border-violet-600/20 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-bold">
                      <Star className="w-3 h-3 fill-white" /> Most Popular
                    </div>
                  </div>
                )}
                <h3 className="font-display font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1 mb-6">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground text-sm mb-1">{plan.period}</span>}
                </div>
                <Link
                  href={plan.href}
                  className={`block text-center py-3 rounded-xl text-sm font-semibold mb-6 transition-all duration-200 ${
                    plan.popular
                      ? "bg-violet-600 text-white hover:bg-violet-700 shadow-[0_0_16px_rgba(108,71,255,0.3)]"
                      : "border border-border text-foreground hover:bg-secondary"
                  }`}
                >
                  {plan.cta}
                </Link>
                <ul className="space-y-2.5 flex-1">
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

          {/* Enterprise CTA */}
          <div className="mt-16 rounded-2xl border border-border bg-card p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold mb-2">Need a custom plan?</h3>
              <p className="text-muted-foreground">
                Get volume discounts, SSO, custom AI models, and a dedicated success manager. We'll build the right package for your team.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Sales <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
