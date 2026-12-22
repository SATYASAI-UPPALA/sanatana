"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Calendar,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  UserPlus,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "@/store/useStore";

export default function SignupPage() {
  const router = useRouter();
  const { language } = useStore();
  const isTe = language === "te";

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const trimmedName = name.trim();
    const ageNum = Number(age);
    const trimmedEmail = email.trim().toLowerCase();
    const digitsPhone = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setError(isTe ? "దయచేసి మీ పూర్తి పేరు నమోదు చేయండి." : "Please enter your full name.");
      return;
    }
    if (!Number.isInteger(ageNum) || ageNum < 5 || ageNum > 120) {
      setError(
        isTe
          ? "దయచేసి సరైన వయస్సు నమోదు చేయండి (5–120)."
          : "Please enter a valid age between 5 and 120."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        isTe
          ? "దయచేసి సరైన ఇమెయిల్ చిరునామా నమోదు చేయండి."
          : "Please enter a valid email address."
      );
      return;
    }
    if (digitsPhone.length < 10 || digitsPhone.length > 15) {
      setError(
        isTe
          ? "దయచేసి సరైన ఫోన్ నంబర్ నమోదు చేయండి (10–15 అంకెలు)."
          : "Please enter a valid phone number (10 to 15 digits)."
      );
      return;
    }
    if (password.length < 6) {
      setError(
        isTe
          ? "పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి."
          : "Password must be at least 6 characters long."
      );
      return;
    }
    if (password !== confirmPassword) {
      setError(
        isTe ? "రెండు పాస్‌వర్డ్‌లు ఒకేలా లేవు." : "Passwords do not match."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          age: ageNum,
          email: trimmedEmail,
          phone: digitsPhone,
          password,
        }),
      });
      const data = (await res.json()) as { error?: string; user?: { name: string } };
      if (!res.ok) {
        setError(data.error || "Could not create account.");
        return;
      }

      setSuccess(
        isTe
          ? `స్వాగతం, ${data.user?.name || trimmedName}! మీ ఖాతా విజయవంతంగా సృష్టించబడింది.`
          : `Welcome, ${data.user?.name || trimmedName}! Your account has been created.`
      );
      setTimeout(() => {
        router.push("/profile");
        router.refresh();
      }, 900);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex items-center justify-center px-4 py-12 transition-colors duration-300">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-full bg-theme-accent text-theme-accent-text flex items-center justify-center text-2xl shadow-md">
            🕉️
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-theme-text leading-[1.35]">
            {isTe ? "కొత్త ఖాతా (Sign Up)" : "Create Your Account"}
          </h1>
          <p className="text-sm text-theme-muted">
            {isTe
              ? "సనాతనలో చేరండి — లాగిన్ అవ్వడానికి ముందు మీ వివరాలతో సైన్ అప్ చేయండి."
              : "Register with your Name, Age, Email & Phone Number to log in and save your devotional journey."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-theme-surface border border-theme-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-4"
        >
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-green-500/10 border border-green-500/30 text-xs text-green-700 dark:text-green-300 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {/* Name & Age */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-theme-accent" />
                {isTe ? "పేరు *" : "Full Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isTe ? "మీ పూర్తి పేరు" : "e.g., Sai Krishna"}
                className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-theme-accent" />
                {isTe ? "వయస్సు *" : "Age *"}
              </label>
              <input
                type="number"
                required
                min={5}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="25"
                className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-theme-accent" />
              {isTe ? "ఇమెయిల్ *" : "Email Address *"}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-theme-accent" />
              {isTe ? "ఫోన్ నంబర్ *" : "Phone Number *"}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 9876543210"
              className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
            />
          </div>

          {/* Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-theme-accent" />
                {isTe ? "పాస్‌వర్డ్ *" : "Password *"}
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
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

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-theme-accent" />
                {isTe ? "నిర్ధారించండి *" : "Confirm Password *"}
              </label>
              <input
                type={showPw ? "text" : "password"}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-4 py-3 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-theme-accent text-theme-accent-text font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-50 transition-opacity shadow-sm mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Creating Account...
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                {isTe ? "సైన్ అప్ చేయండి (Sign Up)" : "Sign Up & Continue"}
              </>
            )}
          </button>

          <p className="text-center text-xs text-theme-muted pt-2">
            {isTe ? "ఇప్పటికే ఖాతా ఉందా? " : "Already have an account? "}
            <Link href="/login" className="text-theme-accent font-bold hover:underline">
              {isTe ? "లాగిన్ చేయండి" : "Log In"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
