// @ts-nocheck
"use client";

import { useState } from "react";
import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, KeyRound, ShieldCheck, CheckCircle } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import StepProgress from "@/components/auth/StepProgress";
import OTPInput from "@/components/auth/OTPInput";

export default function ForgotPasswordPage() {
  const { isLoaded, signIn, setActive } = useSignIn();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    setError("");
    setLoading(true);

    try {
      await signIn.create({
        strategy: "reset_password_email_code",
        identifier: email,
      });
      setStep(2);
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndReset = async (code: string) => {
    if (!signIn) return;
    setError("");
    setLoading(true);

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code,
        password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        setStep(3);
        setTimeout(() => router.push("/dashboard"), 2000);
      } else {
        console.error(result);
        setError("Unable to reset password.");
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Invalid code or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      quote="Security is a top priority. I love that UXAudit AI makes it easy to recover access without compromising enterprise-grade security standards."
      author="Marcus Webb"
      role="Head of Engineering, UXAudit AI"
    >
      {step !== 3 && <StepProgress currentStep={step} totalSteps={2} />}

      {/* STEP 1: Request Reset */}
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <Link href="/sign-in" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to sign in
          </Link>
          
          <div className="w-12 h-12 rounded-xl bg-violet-600/10 flex items-center justify-center mb-6">
            <KeyRound className="w-6 h-6 text-violet-600" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Reset password</h1>
          <p className="text-sm text-muted-foreground mb-8">Enter your email and we'll send you a code to reset your password.</p>

          <form onSubmit={handleRequestReset} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com" 
                required
                className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all"
              />
            </div>
            
            {error && <p className="text-xs font-medium text-red-500">{error}</p>}
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-glow transition-all duration-200 disabled:opacity-50 mt-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send Reset Code"}
            </button>
          </form>
        </div>
      )}

      {/* STEP 2: Verify & Set New Password */}
      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
          <div className="w-16 h-16 rounded-2xl bg-violet-600/10 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-violet-600" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Check your email</h1>
          <p className="text-sm text-muted-foreground mb-8">
            We sent a 6-digit verification code to <span className="font-medium text-foreground">{email}</span>.
          </p>

          <div className="mb-6 text-left">
            <label className="block text-sm font-medium text-foreground mb-1.5">New Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required
              className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all mb-6"
            />
          </div>

          <div className="mb-8">
            <p className="text-sm font-medium text-foreground mb-4 text-left">Enter 6-digit code</p>
            <OTPInput length={6} onComplete={handleVerifyAndReset} isLoading={loading} />
            {error && <p className="text-sm font-medium text-red-500 mt-4">{error}</p>}
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => setStep(1)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Use a different email
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Success Celebration */}
      {step === 3 && (
        <div className="animate-in zoom-in-95 fade-in duration-700 text-center flex flex-col items-center justify-center h-full">
          <div className="relative">
            <div className="absolute inset-0 bg-violet-600 rounded-full blur-xl opacity-50 animate-pulse" />
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center relative z-10 shadow-glow">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mt-8 mb-2">Password Reset!</h1>
          <p className="text-muted-foreground">Logging you in securely...</p>
        </div>
      )}
    </AuthLayout>
  );
}
