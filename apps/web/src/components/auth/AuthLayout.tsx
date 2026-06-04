import Link from "next/link";
import { Zap, CheckCircle } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  quote?: string;
  author?: string;
  role?: string;
}

export default function AuthLayout({
  children,
  quote = "UXAudit AI replaced our $8,000/month UX consultant contract. The AI finds issues I would have missed. Absolutely game-changing for our agency.",
  author = "Sarah Chen",
  role = "Head of Product, TechFlow",
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-stretch bg-background">
      {/* Left side - Marketing/Testimonial */}
      <div className="hidden lg:flex flex-col w-[45%] bg-secondary/20 border-r border-border p-12 justify-between relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_0%_-20%,rgba(108,71,255,0.15),transparent)] pointer-events-none" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-16 w-fit group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(108,71,255,0.4)] group-hover:shadow-[0_0_30px_rgba(108,71,255,0.6)] transition-shadow">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">UXAudit AI</span>
          </Link>
          
          <h2 className="font-display text-4xl font-bold mb-8 leading-tight max-w-md">
            Start getting professional UX audits in seconds.
          </h2>
          
          <ul className="space-y-5">
            {[
              "Instant AI visual analysis",
              "WCAG 2.1 accessibility checks",
              "Conversion rate optimization",
              "Client-ready PDF reports"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-foreground/90">
                <CheckCircle className="w-5 h-5 text-violet-500 flex-shrink-0" />
                <span className="font-medium text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Testimonial Card */}
        <div className="relative z-10 rounded-2xl bg-card border border-border p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] mt-12 backdrop-blur-sm">
          <div className="flex gap-1 mb-4">
            {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-sm">★</span>)}
          </div>
          <p className="text-sm leading-relaxed text-foreground mb-6 font-medium">
            "{quote}"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              {author.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">{author}</div>
              <div className="text-xs text-muted-foreground">{role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form Area */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
        {/* Mobile-only background effects */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_100%_100%_at_50%_-20%,rgba(108,71,255,0.15),transparent)] lg:hidden pointer-events-none" />
        
        <div className="w-full max-w-[420px] relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </div>
    </div>
  );
}
