import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — UXAudit AI",
  description: "UX design tips, accessibility guides, and product insights from the UXAudit AI team.",
};

const posts = [
  { slug: "wcag-checklist-2025", title: "The Complete WCAG 2.1 Checklist for Product Teams in 2025", excerpt: "A practical, actionable guide to making your product accessible — from color contrast to keyboard navigation.", category: "Accessibility", readTime: "8 min read", date: "Jun 1, 2025", featured: true },
  { slug: "ux-audit-vs-usability-testing", title: "UX Audit vs. Usability Testing: Which Does Your Team Need?", excerpt: "Both methods reveal UX problems, but they serve very different purposes. Here's how to choose the right one.", category: "UX Strategy", readTime: "5 min read", date: "May 28, 2025", featured: false },
  { slug: "conversion-rate-ux-mistakes", title: "10 UX Mistakes That Are Killing Your Conversion Rate", excerpt: "From poor CTA placement to missing trust signals — the most common design errors that cost SaaS companies millions.", category: "Conversion", readTime: "6 min read", date: "May 22, 2025", featured: false },
  { slug: "mobile-first-design-2025", title: "Mobile-First Design: Beyond Responsive Layouts", excerpt: "True mobile-first design is about more than breakpoints. Here's a framework for thinking mobile from the ground up.", category: "Design", readTime: "7 min read", date: "May 15, 2025", featured: false },
  { slug: "ai-ux-research-tools", title: "How AI is Changing UX Research in 2025", excerpt: "From automated usability testing to AI-powered heatmap analysis — the tools reshaping how we understand users.", category: "AI & UX", readTime: "9 min read", date: "May 8, 2025", featured: false },
  { slug: "design-systems-scale", title: "Building a Design System That Scales with Your Team", excerpt: "The practical playbook for creating component libraries, documentation, and governance that actually stick.", category: "Design Systems", readTime: "10 min read", date: "Apr 30, 2025", featured: false },
];

const categoryColors: Record<string, string> = {
  "Accessibility": "text-green-600 bg-green-500/10",
  "UX Strategy":   "text-violet-600 bg-violet-600/10",
  "Conversion":    "text-amber-600 bg-amber-500/10",
  "Design":        "text-blue-600 bg-blue-500/10",
  "AI & UX":       "text-cyan-600 bg-cyan-500/10",
  "Design Systems":"text-pink-600 bg-pink-500/10",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">Blog</h1>
            <p className="text-lg text-muted-foreground">UX insights, accessibility guides, and product design tips.</p>
          </div>

          {/* Featured Post */}
          <div className="rounded-2xl border border-border bg-card p-8 mb-8 hover:border-violet-600/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 group">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${categoryColors[featured.category]}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs font-bold text-violet-600 bg-violet-600/10 px-2.5 py-1 rounded-full">Featured</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-3 group-hover:text-violet-600 transition-colors leading-snug">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
                  <span>{featured.date}</span>
                </div>
              </div>
              <div className="md:w-64 h-48 md:h-auto rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <div className="text-4xl">📝</div>
              </div>
            </div>
          </div>

          {/* Post Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="rounded-2xl border border-border bg-card p-6 hover:border-violet-600/20 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 group flex flex-col">
                <div className="mb-4">
                  <div className="h-36 rounded-xl bg-gradient-to-br from-secondary to-border flex items-center justify-center mb-4">
                    <div className="text-3xl">📄</div>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${categoryColors[post.category]}`}>
                    {post.category}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base mb-2 group-hover:text-violet-600 transition-colors leading-snug flex-1">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
