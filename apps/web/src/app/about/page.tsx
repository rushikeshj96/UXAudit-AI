import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Zap, Target, Heart, Users, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — UXAudit AI",
  description: "Learn about our mission to make professional UX consulting accessible to every product team.",
};

const values = [
  { icon: Target, title: "Accuracy First", desc: "We obsess over the quality of AI findings. A wrong recommendation is worse than no recommendation.", color: "text-violet-600", bg: "bg-violet-600/10" },
  { icon: Heart, title: "Accessibility Always", desc: "We practice what we preach. UXAudit AI itself is WCAG 2.1 AA compliant by design.", color: "text-green-600", bg: "bg-green-500/10" },
  { icon: Users, title: "Built for Teams", desc: "Great UX is a team sport. We build features that bring designers, developers, and PMs together.", color: "text-cyan-600", bg: "bg-cyan-500/10" },
  { icon: Zap, title: "Speed Matters", desc: "Every second counts when you're shipping. We designed UXAudit AI to give you answers in under 60 seconds.", color: "text-amber-600", bg: "bg-amber-500/10" },
];

const team = [
  { name: "Alex Chen", role: "CEO & Co-Founder", bio: "Ex-Google UX researcher. 12 years in product design and AI/ML.", avatar: "AC" },
  { name: "Sarah Malik", role: "CTO & Co-Founder", bio: "Former ML engineer at OpenAI. Built the AI analysis engine from scratch.", avatar: "SM" },
  { name: "James Park", role: "Head of Design", bio: "Ex-Figma. Designed products used by 10M+ users. WCAG expert.", avatar: "JP" },
  { name: "Priya Nair", role: "Head of Product", bio: "Former PM at Stripe. Focused on making enterprise UX tools human.", avatar: "PN" },
  { name: "Marcus Webb", role: "Head of Engineering", bio: "Full-stack engineer with 10+ years. Obsessed with performance and scalability.", avatar: "MW" },
  { name: "Elena Torres", role: "Head of Customer Success", bio: "Helped 500+ design teams adopt UX best practices at scale.", avatar: "ET" },
];

const milestones = [
  { year: "2023", event: "UXAudit AI founded by Alex and Sarah after experiencing the pain of expensive, slow UX audits firsthand." },
  { year: "Q1 2024", event: "Launched private beta with 50 design agencies. Processed 10,000+ audits in the first month." },
  { year: "Q3 2024", event: "Public launch. Reached 1,000 paying customers within 60 days. Raised $3.2M seed round." },
  { year: "Q1 2025", event: "Launched Team plan and collaboration features. Hit 10,000 active teams globally." },
  { year: "2025", event: "Expanding AI models, launching Enterprise tier, and building the accessibility compliance report." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(108,71,255,0.12),transparent)]" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-6">
              <Heart className="w-3.5 h-3.5 fill-violet-600" />
              Our Story
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Making great UX{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-500">
                accessible to everyone
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe every product team — not just those with $50,000 consultant budgets — deserves access to professional-grade UX analysis. UXAudit AI exists to democratize UX excellence.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-5">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  UX audits have been the exclusive domain of senior UX consultants charging $200–500/hour for decades. This leaves 99% of product teams shipping products with avoidable UX mistakes — costing them users, conversions, and reputation.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We built UXAudit AI to change that. Using the same methodologies as world-class UX professionals — combined with AI vision models — we deliver consistent, actionable UX insights in under 60 seconds.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our vision is a world where every product ships with exceptional UX by default — because the tools to achieve it are fast, affordable, and as smart as the best consultant you've ever hired.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "10K+", label: "Teams Using UXAudit" },
                  { value: "500K+", label: "Audits Completed" },
                  { value: "98%", label: "Customer Satisfaction" },
                  { value: "60s", label: "Average Audit Time" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border bg-card p-6 text-center">
                    <div className="font-display text-3xl font-bold text-violet-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground">The principles that guide every decision we make.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-border bg-card p-6 hover:border-violet-600/20 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
                  <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center mb-4`}>
                    <v.icon className={`w-6 h-6 ${v.color}`} />
                  </div>
                  <h3 className="font-display font-bold text-base mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">Meet the Team</h2>
              <p className="text-lg text-muted-foreground">Built by designers, engineers, and researchers who've lived this problem.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {team.map((member) => (
                <div key={member.name} className="rounded-2xl border border-border bg-card p-6 hover:border-violet-600/20 transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                      {member.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{member.name}</div>
                      <div className="text-sm text-violet-600 font-medium">{member.role}</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey / Timeline */}
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">Our Journey</h2>
            </div>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <div key={i} className="flex gap-6 pl-12 relative">
                    <div className="absolute left-0 w-8 h-8 rounded-full bg-violet-600 border-4 border-background flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 text-white fill-white" />
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="font-display font-bold text-violet-600 text-sm mb-1">{m.year}</div>
                      <p className="text-sm text-foreground leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary/30">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight mb-4">Join us on our mission</h2>
            <p className="text-muted-foreground mb-8">Start your first free audit today and experience the future of UX analysis.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up" className="flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_20px_rgba(108,71,255,0.3)]">
                <Zap className="w-4 h-4 fill-white" /> Start Free Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-border rounded-xl hover:bg-secondary transition-colors">
                Contact the Team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
