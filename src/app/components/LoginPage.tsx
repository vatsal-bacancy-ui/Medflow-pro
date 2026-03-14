import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Pill,
  Stethoscope,
  User,
  Building2,
  ShieldCheck,
  ChevronLeft,
  Lock,
  Mail,
  Eye,
  EyeOff,
  UserPlus,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import type { UserRole } from "../data/seedData";

const roleConfig: Record<
  string,
  { label: string; icon: any; color: string; bg: string; textColor: string; gradient: string }
> = {
  provider: {
    label: "Provider",
    icon: Stethoscope,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    textColor: "text-emerald-300",
    gradient: "from-emerald-500 to-teal-600",
  },
  patient: {
    label: "Patient",
    icon: User,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    textColor: "text-blue-300",
    gradient: "from-blue-500 to-indigo-600",
  },
  pharmacy: {
    label: "Pharmacy",
    icon: Building2,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    textColor: "text-orange-300",
    gradient: "from-orange-500 to-amber-600",
  },
  admin: {
    label: "Admin",
    icon: ShieldCheck,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    textColor: "text-purple-300",
    gradient: "from-purple-500 to-violet-600",
  },
};

const demoAccounts: { name: string; email: string; role: UserRole }[] = [
  { name: "Dr. Sarah Chen", email: "sarah.chen@medflow.com", role: "provider" },
  { name: "John Williams", email: "john.williams@email.com", role: "patient" },
  { name: "Bay Area Medical Pharmacy", email: "info@bayareamedpharm.com", role: "pharmacy" },
  { name: "System Admin", email: "admin@medflow.com", role: "admin" },
];

export function LoginPage() {
  const navigate = useNavigate();
  const { loginAsUser, login } = useAuth();
  const { users, addUser, generateId } = useData();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("patient");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setName("");
    setRole("patient");
    setError("");
    setSuccess("");
  };

  const handleLogin = () => {
    setError("");
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }
    const success = login(email.trim());
    if (!success) {
      setError("Invalid email or password. No account found with that email.");
    }
  };

  const handleRegister = () => {
    setError("");
    setSuccess("");
    if (!name.trim()) {
      setError("Please enter your full name");
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }
    if (!password.trim() || password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    // Check if email already exists
    const exists = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      setError("An account with this email already exists. Try signing in instead.");
      return;
    }
    // Create new user
    const newUser = {
      id: generateId("user"),
      name: name.trim(),
      email: email.trim(),
      role,
    };
    addUser(newUser);
    setSuccess(`Account created! Signing you in as ${roleConfig[role].label}...`);
    setTimeout(() => {
      loginAsUser(newUser);
    }, 1200);
  };

  const handleDemoLogin = (demoEmail: string) => {
    const user = users.find((u) => u.email.toLowerCase() === demoEmail.toLowerCase());
    if (user) {
      loginAsUser(user);
    }
  };

  return (
    <div className="min-h-screen bg-[#050a0e] flex">
      {/* ──── Left panel: decorative ──── */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-[#050a0e] to-teal-900/30" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-teal-500/6 rounded-full blur-[100px]" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,185,129,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Back to website */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/40 hover:text-white/70 text-[14px] transition-colors cursor-pointer w-fit"
            style={{ fontWeight: 500 }}
          >
            <ChevronLeft className="w-4 h-4" />
            Back to website
          </button>

          {/* Center content */}
          <div className="flex-1 flex flex-col justify-center max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <span className="text-[24px] text-white tracking-tight" style={{ fontWeight: 700 }}>
                MedFlow<span className="text-emerald-400">Pro</span>
              </span>
            </div>

            <h2 className="text-[32px] text-white leading-tight mb-4" style={{ fontWeight: 700 }}>
              Healthcare management,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                reimagined
              </span>
            </h2>
            <p className="text-[15px] text-white/35 leading-relaxed mb-10">
              Secure e-prescribing, clinical decision support, and role-based workflows for providers, patients, pharmacies, and administrators.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2">
              {["E-Prescribing", "Drug Interactions", "Refill Management", "Audit Trails", "HIPAA Compliant"].map(
                (f) => (
                  <span
                    key={f}
                    className="text-[12px] text-emerald-300/50 bg-emerald-500/8 border border-emerald-500/10 px-3 py-1.5 rounded-full"
                    style={{ fontWeight: 500 }}
                  >
                    {f}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Bottom */}
          <p className="text-[12px] text-white/15">&copy; 2026 MedFlow Pro. All rights reserved.</p>
        </div>
      </div>

      {/* ──── Right panel: form ──── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[440px]">
          {/* Mobile back button & logo */}
          <div className="lg:hidden mb-8">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 text-[14px] transition-colors cursor-pointer mb-6"
              style={{ fontWeight: 500 }}
            >
              <ChevronLeft className="w-4 h-4" />
              Back to website
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <span className="text-[20px] text-white tracking-tight" style={{ fontWeight: 700 }}>
                MedFlow<span className="text-emerald-400">Pro</span>
              </span>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-[28px] text-white mb-2" style={{ fontWeight: 700 }}>
              {isRegister ? "Create an account" : "Welcome back"}
            </h1>
            <p className="text-[15px] text-white/35">
              {isRegister
                ? "Sign up to access the MedFlow Pro platform"
                : "Sign in to your MedFlow Pro account"}
            </p>
          </div>

          {/* ──── Form card ──── */}
          <div className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-7">
            {/* Register: Name field */}
            {isRegister && (
              <div className="mb-4">
                <label className="block text-[13px] text-white/50 mb-2" style={{ fontWeight: 500 }}>
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/20" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError("");
                    }}
                    placeholder="John Doe"
                    className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-white text-[14px] placeholder:text-white/20 outline-none focus:border-emerald-500/40 transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div className="mb-4">
              <label className="block text-[13px] text-white/50 mb-2" style={{ fontWeight: 500 }}>
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/20" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && !isRegister && handleLogin()}
                  placeholder="you@example.com"
                  className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-white text-[14px] placeholder:text-white/20 outline-none focus:border-emerald-500/40 transition-colors"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="mb-4">
              <label className="block text-[13px] text-white/50 mb-2" style={{ fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/20" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && (isRegister ? handleRegister() : handleLogin())}
                  placeholder={isRegister ? "Min. 6 characters" : "Enter your password"}
                  className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl pl-11 pr-11 py-3 text-white text-[14px] placeholder:text-white/20 outline-none focus:border-emerald-500/40 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/40 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                </button>
              </div>
            </div>

            {/* Register: Role selector */}
            {isRegister && (
              <div className="mb-5">
                <label className="block text-[13px] text-white/50 mb-2" style={{ fontWeight: 500 }}>
                  Select Role
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(["provider", "patient", "pharmacy", "admin"] as UserRole[]).map((r) => {
                    const cfg = roleConfig[r];
                    const Icon = cfg.icon;
                    const selected = role === r;
                    return (
                      <button
                        key={r}
                        onClick={() => setRole(r)}
                        className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-[11px] transition-all cursor-pointer ${
                          selected
                            ? `${cfg.bg} border-white/15 ${cfg.color}`
                            : "bg-white/[0.03] border-white/[0.06] text-white/30 hover:bg-white/[0.06] hover:text-white/50"
                        }`}
                        style={{ fontWeight: selected ? 600 : 400 }}
                      >
                        <Icon className="w-4 h-4" />
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Error / Success */}
            {error && (
              <div className="mb-4 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                <p className="text-red-400 text-[13px]">{error}</p>
              </div>
            )}
            {success && (
              <div className="mb-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                <p className="text-emerald-400 text-[13px]">{success}</p>
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={isRegister ? handleRegister : handleLogin}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white rounded-xl py-3.5 text-[15px] transition-all cursor-pointer shadow-lg shadow-emerald-500/15 hover:shadow-emerald-500/25"
              style={{ fontWeight: 600 }}
            >
              {isRegister ? (
                <>
                  <UserPlus className="w-[18px] h-[18px]" />
                  Create Account
                </>
              ) : (
                <>
                  <ArrowRight className="w-[18px] h-[18px]" />
                  Sign In
                </>
              )}
            </button>

            {/* Toggle */}
            <div className="mt-5 text-center">
              <span className="text-[13px] text-white/30">
                {isRegister ? "Already have an account?" : "Don't have an account?"}
              </span>{" "}
              <button
                onClick={() => {
                  setIsRegister(!isRegister);
                  resetForm();
                }}
                className="text-[13px] text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                {isRegister ? "Sign In" : "Register"}
              </button>
            </div>
          </div>

          {/* ──── Demo Accounts ──── */}
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400/50" />
                <span className="text-[12px] text-white/25 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                  Demo Accounts
                </span>
              </div>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 gap-2">
              {demoAccounts.map((demo) => {
                const cfg = roleConfig[demo.role];
                const Icon = cfg.icon;
                return (
                  <button
                    key={demo.email}
                    onClick={() => handleDemoLogin(demo.email)}
                    className="group flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12] rounded-xl px-4 py-3 transition-all cursor-pointer"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shrink-0 shadow-sm`}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] text-white/80 truncate" style={{ fontWeight: 500 }}>
                          {demo.name}
                        </p>
                        <span
                          className={`text-[10px] ${cfg.bg} ${cfg.color} px-2 py-0.5 rounded-full shrink-0`}
                          style={{ fontWeight: 600 }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      <p className="text-[12px] text-white/25 truncate">{demo.email}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/10 group-hover:text-white/30 transition-colors shrink-0" />
                  </button>
                );
              })}
            </div>

            <p className="text-center text-[11px] text-white/15 mt-4">
              <Lock className="w-3 h-3 inline mr-1" />
              Demo accounts require no password — click to instant login
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
