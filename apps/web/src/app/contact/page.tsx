import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Mail, MessageSquare, Phone, MapPin, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — UXAudit AI",
  description: "Get in touch with the UXAudit AI team. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 text-violet-600 text-sm font-medium mb-6">
                <MessageSquare className="w-3.5 h-3.5" />
                Get In Touch
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight mb-5">
                We'd love to{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-500">
                  hear from you
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Whether you have a question about features, pricing, or want to request a demo — our team is ready to answer all your questions.
              </p>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: "Email", value: "hello@uxaudit.ai", href: "mailto:hello@uxaudit.ai" },
                  { icon: MessageSquare, label: "Live Chat", value: "Available Mon–Fri, 9am–6pm EST", href: "#" },
                  { icon: Phone, label: "Sales", value: "+1 (555) 000-0000", href: "tel:+15550000000" },
                  { icon: MapPin, label: "Location", value: "San Francisco, CA, USA", href: "#" },
                ].map((item) => (
                  <a key={item.label} href={item.href} className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-violet-600/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-violet-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{item.label}</div>
                      <div className="text-sm text-muted-foreground group-hover:text-violet-600 transition-colors">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="font-display font-bold text-xl mb-6">Send us a message</h2>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">First Name</label>
                    <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                  <input type="email" placeholder="john@company.com" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all">
                    <option>General Inquiry</option>
                    <option>Sales / Pricing</option>
                    <option>Request a Demo</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea rows={5} placeholder="Tell us how we can help..." className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all resize-none" />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_16px_rgba(108,71,255,0.3)] hover:-translate-y-0.5 transition-all duration-200">
                  <Zap className="w-4 h-4 fill-white" />
                  Send Message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
