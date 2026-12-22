"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Loader2,
  AlertCircle,
  UserPlus,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "@/store/useStore";

export default function LoginPage() {
  const router = useRouter();
  const { language } = useStore();
  const isTe = language === "te";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notRegistered, setNotRegistered] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotRegistered(false);
    setSuccess(null);

    if (!identifier.trim() || !password) {
      setError(
        isTe
          ? "దయచేసి మీ ఇమెయిల్ / ఫోన్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి."
          : "Please enter your email or phone number and password."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
        }),
      });
      const data = (await res.json()) as {
        code?: string;
        error?: string;
        errorTe?: string;
        user?: { name: string };
      };

      if (!res.ok) {
        if (data.code === "USER_NOT_FOUND") {
          setNotRegistered(true);
        }
        setError(
          isTe && data.errorTe
            ? data.errorTe
            : data.error || "Login failed. Please check your details."
        );
        return;
      }

      setSuccess(
        isTe
          ? `స్వాగతం, ${data.user?.name}! మీ ప్రొఫైల్‌కి తీసుకెళ్తున్నాము...`
          : `Welcome back, ${data.user?.name}! Redirecting to your profile...`
      );
      setTimeout(() => {
        router.push("/profile");
        router.refresh();
      }, 700);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex items-center justify-center px-4 py-12 transition-colors duration-300">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-full bg-theme-accent text-theme-accent-text flex items-center justify-center text-2xl shadow-md">
            🕉️
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-theme-text leading-[1.35]">
            {isTe ? "లాగిన్ (Log In)" : "Welcome Back"}
          </h1>
          <p className="text-sm text-theme-muted">
            {isTe
              ? "ఇప్పటికే సైన్ అప్ అయిన యూజర్లు మాత్రమే ఇమెయిల్ లేదా ఫోన్ నంబర్‌తో లాగిన్ అవ్వగలరు."
              : "Only registered users can log in. Sign in with your registered Email or Phone Number."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-theme-surface border border-theme-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-4"
        >
          {error && (
            <div className="space-y-3 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300 font-medium">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              {notRegistered && (
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-theme-accent text-theme-accent-text font-bold text-xs hover:opacity-90"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  {isTe ? "కొత్త ఖాతా సృష్టించండి (Sign Up)" : "Create Account (Sign Up First)"}
                </Link>
              )}
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2 p-3.5 rounded-xl bg-green-500/10 border border-green-500/30 text-xs text-green-700 dark:text-green-300 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-theme-accent" />
              {isTe ? "ఇమెయిల్ లేదా ఫోన్ నంబర్" : "Email or Phone Number"}
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com or 9876543210"
              className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-theme-accent" />
              {isTe ? "పాస్‌వర్డ్" : "Password"}
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 pr-10 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-muted hover:text-theme-text"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-theme-accent text-theme-accent-text font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-50 transition-opacity shadow-sm mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Checking account...
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                {isTe ? "లాగిన్ చేయండి (Log In)" : "Log In"}
              </>
            )}
          </button>

          <div className="border-t border-theme-border pt-4 text-center space-y-2">
            <p className="text-xs text-theme-muted">
              {isTe ? "కొత్త యూజరా? ముందుగా సైన్ అప్ చేయండి:" : "New to Sanatana? Sign up before logging in:"}
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text font-semibold text-sm hover:border-theme-accent hover:text-theme-accent transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              {isTe ? "కొత్త ఖాతా (Sign Up)" : "Create New Account"}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
