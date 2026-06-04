// @ts-nocheck
"use client";

import { useState } from "react";
import { useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, LayoutTemplate, 
  MousePointer2, Eye, ShieldCheck, Presentation, Loader2, CheckCircle
} from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import StepProgress from "@/components/auth/StepProgress";
import OTPInput from "@/components/auth/OTPInput";
import SelectCard from "@/components/auth/SelectCard";

const useCases = [
  { id: "audit_saas", icon: LayoutTemplate, title: "Audit SaaS Products" },
  { id: "conversion", icon: MousePointer2, title: "Increase Conversion Rates" },
  { id: "accessibility", icon: ShieldCheck, title: "Accessibility Reviews" },
  { id: "design_review", icon: Eye, title: "Design & UI Reviews" },
  { id: "client_audit", icon: Presentation, title: "Client UX Audits" },
];

export default function SignUpPage() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form Data
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // We need password for standard Clerk email flow
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>([]);

  // Step 1: Create Account & Send OTP
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUp) return;
    setError("");
    setLoading(true);
    
    try {
      const createdSignUp = await signUp.create({
        emailAddress: email,
        password,
      });
      
      console.log("createdSignUp object:", createdSignUp);
      
      if ((createdSignUp as any).error?.errors?.[0]?.code === "session_exists") {
        router.push("/dashboard");
        return;
      }
      
      if (typeof createdSignUp.prepareVerification === "function") {
        await createdSignUp.prepareVerification({ strategy: "email_code" });
      } else if (typeof createdSignUp.prepareEmailAddressVerification === "function") {
        await createdSignUp.prepareEmailAddressVerification({ strategy: "email_code" });
      } else {
        // If it doesn't exist, maybe it already sent it or we're on a newer version that does it automatically
        console.warn("No prepareVerification method found on createdSignUp!");
        if (createdSignUp.unverifiedFields?.includes("email_address")) {
           throw new Error("Needs email verification but no method found!");
        }
      }
      setStep(2);
    } catch (err: any) {
      console.error("Sign up error:", err);
      if (err.errors) console.error("Clerk errors:", JSON.stringify(err.errors, null, 2));
      
      if (err.errors?.some((e: any) => e.code === "session_exists")) {
        router.push("/dashboard");
        return;
      }
      
      setError(err.errors?.[0]?.longMessage || err.errors?.[0]?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Step 4: Verify OTP and finalize
  const handleVerify = async (code: string) => {
    if (!signUp) return;
    setError("");
    setLoading(true);

    try {
      let completeSignUp;
      if (typeof signUp.attemptVerification === "function") {
        completeSignUp = await signUp.attemptVerification({ strategy: "email_code", code });
      } else if (typeof signUp.attemptEmailAddressVerification === "function") {
        completeSignUp = await signUp.attemptEmailAddressVerification({ code });
      } else {
        throw new Error("No attemptVerification method found on signUp!");
      }

      if (completeSignUp.status === "complete") {
        // Save metadata (Step 2 & 3 data) to the user via Clerk API
        await completeSignUp.update({
          firstName,
          lastName,
          unsafeMetadata: { company, role, useCases: selectedUseCases },
        });
        
        await setActive({ session: completeSignUp.createdSessionId });
        setStep(5); // Show success animation
        setTimeout(() => router.push("/dashboard"), 2000);
      } else {
        console.error(JSON.stringify(completeSignUp, null, 2));
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Invalid verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = (provider: "oauth_google" | "oauth_github") => {
    if (!signUp) return;
    signUp.sso({
      strategy: provider,
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/dashboard",
    });
  };

  return (
    <AuthLayout>
      {step !== 5 && <StepProgress currentStep={step} totalSteps={4} />}

      {/* STEP 1: Email & Password */}
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to website
          </Link>
          
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Create your account</h1>
          <p className="text-sm text-muted-foreground mb-8">Start auditing your UX with AI in seconds.</p>

          <form onSubmit={handleEmailSubmit} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Work Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com" 
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all"
              />
            </div>
            {error && <p className="text-xs font-medium text-red-500">{error}</p>}
            
            <div id="clerk-captcha"></div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-glow transition-all duration-200 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Continue"}
            </button>
          </form>

          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink-0 mx-4 text-xs text-muted-foreground uppercase tracking-widest font-medium">Or continue with</span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-2">
            <button onClick={() => handleOAuth("oauth_google")} type="button" className="flex justify-center items-center gap-2 py-3 border border-border rounded-xl bg-card hover:bg-secondary/50 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
              <span className="text-sm font-medium">Google</span>
            </button>
            <button onClick={() => handleOAuth("oauth_github")} type="button" className="flex justify-center items-center gap-2 py-3 border border-border rounded-xl bg-card hover:bg-secondary/50 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              <span className="text-sm font-medium">GitHub</span>
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-8">
            Already have an account? <Link href="/sign-in" className="text-violet-600 font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      )}

      {/* STEP 2: Personal Info */}
      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Tell us about yourself</h1>
          <p className="text-sm text-muted-foreground mb-8">Help us personalize your experience (Optional).</p>

          <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">First Name</label>
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="John" className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label>
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Company Name</label>
              <input type="text" value={company} onChange={e => setCompany(e.target.value)} placeholder="Acme Corp" className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Your Role</label>
              <select value={role} onChange={e => setRole(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all appearance-none">
                <option value="" disabled>Select your role...</option>
                <option value="Founder">Founder / CEO</option>
                <option value="Product Manager">Product Manager</option>
                <option value="UX/UI Designer">UX/UI Designer</option>
                <option value="Engineer">Frontend Developer</option>
                <option value="Agency">Agency Owner</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setStep(3)} className="px-6 py-3.5 text-sm font-semibold border border-border rounded-xl hover:bg-secondary transition-colors">Skip</button>
              <button type="submit" className="flex-1 flex justify-center items-center gap-2 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-glow transition-all">
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 3: Use Cases */}
      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">What are your goals?</h1>
          <p className="text-sm text-muted-foreground mb-8">Choose all that apply. This helps us tune the AI recommendations.</p>

          <div className="space-y-3 mb-8">
            {useCases.map((uc) => (
              <SelectCard
                key={uc.id}
                id={uc.id}
                icon={uc.icon}
                title={uc.title}
                selected={selectedUseCases.includes(uc.id)}
                onClick={(id) => {
                  setSelectedUseCases(prev => 
                    prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
                  );
                }}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="px-6 py-3.5 text-sm font-semibold border border-border rounded-xl hover:bg-secondary transition-colors">Back</button>
            <button type="button" onClick={() => setStep(4)} className="flex-1 flex justify-center items-center gap-2 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-glow transition-all">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Email OTP Verification */}
      {step === 4 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
          <div className="w-16 h-16 rounded-2xl bg-violet-600/10 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-violet-600" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Verify your email</h1>
          <p className="text-sm text-muted-foreground mb-8">
            We sent a 6-digit verification code to <span className="font-medium text-foreground">{email}</span>.
          </p>

          <div className="mb-8">
            <OTPInput length={6} onComplete={handleVerify} isLoading={loading} />
            {error && <p className="text-sm font-medium text-red-500 mt-4">{error}</p>}
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => handleEmailSubmit({ preventDefault: () => {} } as any)}
              className="text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors"
            >
              Resend code
            </button>
            <br />
            <button 
              onClick={() => setStep(1)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Change email address
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Success Celebration */}
      {step === 5 && (
        <div className="animate-in zoom-in-95 fade-in duration-700 text-center flex flex-col items-center justify-center h-full">
          <div className="relative">
            <div className="absolute inset-0 bg-violet-600 rounded-full blur-xl opacity-50 animate-pulse" />
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center relative z-10 shadow-glow">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mt-8 mb-2">Account Created!</h1>
          <p className="text-muted-foreground">Preparing your dashboard...</p>
        </div>
      )}
    </AuthLayout>
  );
}

