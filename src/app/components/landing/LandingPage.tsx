import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Pill,
  Stethoscope,
  Users,
  Building2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Zap,
  Lock,
  BarChart3,
  FileText,
  Bell,
  RefreshCw,
  Shield,
  Database,
  Activity,
  ChevronRight,
  Star,
  Globe,
  Layers,
  MousePointerClick,
  Heart,
  ClipboardList,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

/* ─────────── 3D tilt card ─────────── */
function Tilt3DCard({
  children,
  className = "",
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(800px) rotateX(0deg) rotateY(0deg)");
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 20;
    const rotateY = (x - 0.5) * 20;
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`);
    setGlarePos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlarePos({ x: 50, y: 50 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
      style={{
        transform,
        transition: "transform 0.15s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
          }}
        />
      )}
    </div>
  );
}

/* ─────────── Animated counter ─────────── */
function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ─────────── Floating particle background ─────────── */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            background: `rgba(16, 185, 129, ${Math.random() * 0.3 + 0.1})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `floatParticle ${8 + Math.random() * 12}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────── Data ─────────── */
const features = [
  {
    icon: FileText,
    title: "E-Prescribing",
    description: "Create, manage, and send electronic prescriptions with full drug interaction checking and formulary validation.",
    color: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: AlertTriangle,
    title: "Drug Interaction Alerts",
    description: "Real-time clinical decision support with severity-graded drug interaction warnings before prescribing.",
    color: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
  {
    icon: RefreshCw,
    title: "Refill Management",
    description: "Streamlined refill request workflow between patients, providers, and pharmacies with status tracking.",
    color: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Shield,
    title: "Prior Authorization",
    description: "Automated prior authorization submissions with real-time status updates from insurance providers.",
    color: "from-purple-500 to-violet-600",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
  },
  {
    icon: Activity,
    title: "Adherence Tracking",
    description: "Monitor medication adherence with smart reminders, compliance scoring, and gap analysis dashboards.",
    color: "from-rose-500 to-pink-600",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-400",
  },
  {
    icon: Database,
    title: "Full CRUD Operations",
    description: "Complete create, read, update, and delete across 13 entity types with real-time server sync.",
    color: "from-cyan-500 to-sky-600",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Inline SVG charts with prescription trends, adherence rates, and operational metrics per portal.",
    color: "from-green-500 to-emerald-600",
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
  },
  {
    icon: Bell,
    title: "Clinical Alerts",
    description: "Configurable alert system for drug interactions, allergies, contraindications, and compliance gaps.",
    color: "from-orange-500 to-red-600",
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
  },
];

const portals = [
  {
    role: "Provider",
    icon: Stethoscope,
    color: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-500/20",
    features: ["Write & manage prescriptions", "Patient history lookup", "Drug interaction checking", "Clinical alerts dashboard"],
  },
  {
    role: "Patient",
    icon: Heart,
    color: "from-blue-500 to-indigo-600",
    shadow: "shadow-blue-500/20",
    border: "border-blue-500/20",
    features: ["View active medications", "Request prescription refills", "Medication reminders", "Insurance & copay info"],
  },
  {
    role: "Pharmacy",
    icon: Building2,
    color: "from-orange-500 to-amber-600",
    shadow: "shadow-orange-500/20",
    border: "border-orange-500/20",
    features: ["Receive e-prescriptions", "Fill & dispense tracking", "Inventory management", "Refill request processing"],
  },
  {
    role: "Admin",
    icon: ShieldCheck,
    color: "from-purple-500 to-violet-600",
    shadow: "shadow-purple-500/20",
    border: "border-purple-500/20",
    features: ["User management & RBAC", "Full audit trail logs", "System-wide analytics", "Entity CRUD operations"],
  },
];

const stats = [
  { value: 13, suffix: "+", label: "Entity Types" },
  { value: 4, suffix: "", label: "Role Portals" },
  { value: 100, suffix: "%", label: "CRUD Coverage" },
  { value: 99, suffix: ".9%", label: "Uptime SLA" },
];

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief Medical Officer",
    quote: "MedFlow Pro transformed how we handle prescriptions. Drug interaction checking alone has prevented dozens of adverse events.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Pharmacy Director",
    quote: "The pharmacy portal is incredibly intuitive. Refill management went from 20 minutes to 2 minutes per request.",
    rating: 5,
  },
  {
    name: "Maria Thompson",
    role: "Healthcare Administrator",
    quote: "Finally, a system with real audit trails and role-based access. Compliance audits are now a breeze.",
    rating: 5,
  },
];

/* ─────────── Main component ─────────── */
export function LandingPage() {
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="min-h-screen bg-[#050a0e] text-white overflow-x-hidden">
      <style>{`
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
          25% { transform: translateY(-30px) translateX(10px); opacity: 0.8; }
          50% { transform: translateY(-15px) translateX(-15px); opacity: 0.5; }
          75% { transform: translateY(-40px) translateX(5px); opacity: 0.7; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .gradient-text {
          background: linear-gradient(135deg, #10b981, #06b6d4, #8b5cf6, #10b981);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 6s ease-in-out infinite;
        }
        .grid-bg {
          background-image:
            linear-gradient(rgba(16, 185, 129, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
      `}</style>

      {/* ═══════════ NAV ═══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#050a0e]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Pill className="w-5 h-5 text-white" />
            </div>
            <span className="text-[20px] tracking-tight" style={{ fontWeight: 700 }}>
              MedFlow<span className="text-emerald-400">Pro</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[14px] text-white/60 hover:text-white transition-colors">
              Features
            </a>
            <a href="#portals" className="text-[14px] text-white/60 hover:text-white transition-colors">
              Portals
            </a>
            <a href="#stats" className="text-[14px] text-white/60 hover:text-white transition-colors">
              Metrics
            </a>
            <a href="#testimonials" className="text-[14px] text-white/60 hover:text-white transition-colors">
              Reviews
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/app")}
              className="hidden sm:flex items-center gap-2 text-[14px] text-white/70 hover:text-white px-4 py-2 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              Sign In
            </button>
            <button
              onClick={() => navigate("/app")}
              className="flex items-center gap-2 text-[14px] bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
              style={{ fontWeight: 600 }}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative pt-[140px] pb-[100px] grid-bg">
        <FloatingParticles />

        {/* Gradient orbs */}
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-emerald-500/8 rounded-full blur-[120px]" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-cyan-500/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] bg-purple-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-8">
                  <div className="relative">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full" style={{ animation: "pulse-ring 1.5s ease-out infinite" }} />
                  </div>
                  <span className="text-emerald-300 text-[13px]" style={{ fontWeight: 500 }}>
                    Healthcare Platform v2.0
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-[52px] lg:text-[64px] leading-[1.05] tracking-tight mb-6"
                style={{ fontWeight: 800 }}
              >
                The Future of{" "}
                <span className="gradient-text">Medication Management</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[18px] text-white/50 leading-relaxed mb-10 max-w-xl"
              >
                A comprehensive healthcare platform with four role-specific portals,
                full CRUD operations across 13 entity types, real-time clinical decision
                support, and end-to-end e-prescribing workflows.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <button
                  onClick={() => navigate("/app")}
                  className="group flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 px-8 py-4 rounded-2xl transition-all cursor-pointer shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02]"
                  style={{ fontWeight: 600 }}
                >
                  <MousePointerClick className="w-5 h-5" />
                  <span className="text-[16px]">Launch Platform</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#features"
                  className="flex items-center gap-3 border border-white/10 hover:border-white/20 px-8 py-4 rounded-2xl transition-all cursor-pointer hover:bg-white/5 text-white/70 hover:text-white"
                >
                  <Layers className="w-5 h-5" />
                  <span className="text-[16px]" style={{ fontWeight: 500 }}>Explore Features</span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-6"
              >
                {[
                  { icon: CheckCircle2, text: "HIPAA Compliant" },
                  { icon: Zap, text: "Real-time Sync" },
                  { icon: Lock, text: "Role-Based Access" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-emerald-400" />
                    <span className="text-[13px] text-white/40" style={{ fontWeight: 500 }}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right - 3D Dashboard preview */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Tilt3DCard className="rounded-2xl overflow-hidden">
                <div className="relative bg-gradient-to-br from-[#0d1f17] to-[#0a1a14] border border-emerald-500/10 rounded-2xl p-1 shadow-2xl shadow-emerald-900/30">
                  {/* Fake window bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <div className="flex-1 flex justify-center">
                      <div className="bg-white/5 rounded-lg px-4 py-1">
                        <span className="text-[11px] text-white/30">medflow-pro.app</span>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard mock */}
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Pill className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-[13px] text-white/80" style={{ fontWeight: 600 }}>Provider Dashboard</p>
                        <p className="text-[10px] text-white/30">Dr. Sarah Chen</p>
                      </div>
                    </div>

                    {/* Mini stat cards */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[
                        { label: "Active Rx", value: "47", color: "emerald" },
                        { label: "Patients", value: "128", color: "blue" },
                        { label: "Alerts", value: "3", color: "amber" },
                      ].map((s) => (
                        <div key={s.label} className="bg-white/5 rounded-xl p-3">
                          <p className="text-[10px] text-white/30 mb-1">{s.label}</p>
                          <p className="text-[20px] text-white/90" style={{ fontWeight: 700 }}>{s.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Mini chart */}
                    <div className="bg-white/5 rounded-xl p-3 mb-3">
                      <p className="text-[10px] text-white/30 mb-2">Prescription Volume (7d)</p>
                      <svg viewBox="0 0 200 50" className="w-full h-auto">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d="M0,40 Q25,35 40,30 T80,20 T120,25 T160,15 T200,10 V50 H0 Z" fill="url(#chartGrad)" />
                        <path d="M0,40 Q25,35 40,30 T80,20 T120,25 T160,15 T200,10" fill="none" stroke="#10b981" strokeWidth="2" />
                        {[
                          { x: 0, y: 40 }, { x: 40, y: 30 }, { x: 80, y: 20 },
                          { x: 120, y: 25 }, { x: 160, y: 15 }, { x: 200, y: 10 },
                        ].map((p, i) => (
                          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#10b981" />
                        ))}
                      </svg>
                    </div>

                    {/* Mini table rows */}
                    <div className="space-y-1.5">
                      {[
                        { name: "Amoxicillin 500mg", status: "Active", statusColor: "text-emerald-400" },
                        { name: "Lisinopril 10mg", status: "Pending", statusColor: "text-amber-400" },
                        { name: "Metformin 850mg", status: "Filled", statusColor: "text-blue-400" },
                      ].map((rx) => (
                        <div key={rx.name} className="flex items-center justify-between bg-white/[0.03] rounded-lg px-3 py-2">
                          <span className="text-[11px] text-white/50">{rx.name}</span>
                          <span className={`text-[10px] ${rx.statusColor}`} style={{ fontWeight: 500 }}>{rx.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ TRUSTED BY (logos strip) ═══════════ */}
      <section className="py-16 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[13px] text-white/20 mb-8 tracking-widest uppercase" style={{ fontWeight: 600 }}>
            Built for modern healthcare organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {["HIPAA", "HL7 FHIR", "NCPDP", "Surescripts", "CMS", "FDA"].map((name) => (
              <div key={name} className="flex items-center gap-2 text-white/15 hover:text-white/30 transition-colors">
                <Globe className="w-5 h-5" />
                <span className="text-[15px] tracking-wide" style={{ fontWeight: 700 }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURES ═══════════ */}
      <section id="features" className="py-[120px] relative">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] -translate-y-1/2" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-6">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300 text-[13px]" style={{ fontWeight: 500 }}>Powerful Features</span>
            </div>
            <h2 className="text-[42px] lg:text-[52px] tracking-tight mb-5" style={{ fontWeight: 800 }}>
              Everything you need,{" "}
              <span className="gradient-text">nothing you don't</span>
            </h2>
            <p className="text-[17px] text-white/40 max-w-2xl mx-auto leading-relaxed">
              A comprehensive suite of healthcare management tools designed for
              every stakeholder in the medication lifecycle.
            </p>
          </motion.div>

          {/* Feature grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <Tilt3DCard className="h-full">
                  <div
                    className={`group h-full bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12] rounded-2xl p-6 transition-all duration-300 cursor-default`}
                    onMouseEnter={() => setActiveFeature(i)}
                  >
                    <div className={`w-12 h-12 ${feature.iconBg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                    </div>
                    <h3 className="text-[16px] text-white/90 mb-2" style={{ fontWeight: 600 }}>
                      {feature.title}
                    </h3>
                    <p className="text-[13px] text-white/35 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PORTALS ═══════════ */}
      <section id="portals" className="py-[120px] relative bg-white/[0.01]">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 mb-6">
              <Users className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-purple-300 text-[13px]" style={{ fontWeight: 500 }}>Role-Based Access</span>
            </div>
            <h2 className="text-[42px] lg:text-[52px] tracking-tight mb-5" style={{ fontWeight: 800 }}>
              Four portals,{" "}
              <span className="gradient-text">one platform</span>
            </h2>
            <p className="text-[17px] text-white/40 max-w-2xl mx-auto leading-relaxed">
              Each role gets a tailored experience with unique sidebar colors,
              dashboards, and functionality scoped to their workflow.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {portals.map((portal, i) => (
              <motion.div
                key={portal.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Tilt3DCard className="h-full">
                  <div className={`group h-full bg-white/[0.03] hover:bg-white/[0.06] border ${portal.border} hover:border-white/15 rounded-2xl p-6 transition-all duration-300`}>
                    <div className={`w-14 h-14 bg-gradient-to-br ${portal.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${portal.shadow} group-hover:scale-110 transition-transform duration-300`}>
                      <portal.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-[20px] text-white/90 mb-1" style={{ fontWeight: 700 }}>
                      {portal.role}
                    </h3>
                    <p className="text-[12px] text-white/25 mb-5" style={{ fontWeight: 500 }}>Portal</p>
                    <ul className="space-y-3">
                      {portal.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          <span className="text-[13px] text-white/45 leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => navigate("/app")}
                      className="mt-6 w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 rounded-xl py-2.5 text-[13px] text-white/60 hover:text-white transition-all cursor-pointer"
                      style={{ fontWeight: 500 }}
                    >
                      Enter as {portal.role}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section id="stats" className="py-[100px] relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-purple-500/5" />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Tilt3DCard>
                  <div className="text-center bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8">
                    <p className="text-[48px] lg:text-[56px] gradient-text mb-2" style={{ fontWeight: 800 }}>
                      <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-[14px] text-white/30" style={{ fontWeight: 500 }}>
                      {stat.label}
                    </p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════���══════ HOW IT WORKS ═══════════ */}
      <section className="py-[120px] relative bg-white/[0.01]">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
              <ClipboardList className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-cyan-300 text-[13px]" style={{ fontWeight: 500 }}>Simple Workflow</span>
            </div>
            <h2 className="text-[42px] lg:text-[52px] tracking-tight mb-5" style={{ fontWeight: 800 }}>
              How it{" "}
              <span className="gradient-text">works</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Sign In by Role",
                desc: "Choose your portal — Provider, Patient, Pharmacy, or Admin. Each gets a tailored dashboard experience.",
                icon: Lock,
                iconBg: "bg-emerald-500/10",
                iconColor: "text-emerald-400",
              },
              {
                step: "02",
                title: "Manage & Prescribe",
                desc: "Create prescriptions, check drug interactions, process refills, and manage patient records with full CRUD.",
                icon: FileText,
                iconBg: "bg-blue-500/10",
                iconColor: "text-blue-400",
              },
              {
                step: "03",
                title: "Track & Optimize",
                desc: "Monitor adherence rates, review audit logs, process prior authorizations, and analyze operational metrics.",
                icon: TrendingUp,
                iconBg: "bg-purple-500/10",
                iconColor: "text-purple-400",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Tilt3DCard className="h-full">
                  <div className="relative h-full bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 overflow-hidden">
                    <span className="absolute top-4 right-4 text-[80px] text-white/[0.03] leading-none" style={{ fontWeight: 900 }}>
                      {item.step}
                    </span>
                    <div className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center mb-6`}>
                      <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                    <h3 className="text-[20px] text-white/90 mb-3" style={{ fontWeight: 700 }}>
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-white/35 leading-relaxed">{item.desc}</p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section id="testimonials" className="py-[120px] relative">
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-300 text-[13px]" style={{ fontWeight: 500 }}>Testimonials</span>
            </div>
            <h2 className="text-[42px] lg:text-[52px] tracking-tight mb-5" style={{ fontWeight: 800 }}>
              Trusted by{" "}
              <span className="gradient-text">healthcare leaders</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Tilt3DCard className="h-full">
                  <div className="h-full bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8">
                    <div className="flex gap-1 mb-5">
                      {Array.from({ length: t.rating }).map((_, si) => (
                        <Star key={si} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-[15px] text-white/50 leading-relaxed mb-8 italic">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                        <span className="text-white text-[13px]" style={{ fontWeight: 700 }}>
                          {t.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="text-[14px] text-white/80" style={{ fontWeight: 600 }}>
                          {t.name}
                        </p>
                        <p className="text-[12px] text-white/30">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-[120px] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Tilt3DCard>
              <div className="relative bg-gradient-to-br from-emerald-900/30 to-teal-900/30 border border-emerald-500/15 rounded-3xl p-12 lg:p-16 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/10 rounded-full blur-[100px]" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-500/30">
                    <Pill className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-[36px] lg:text-[48px] tracking-tight mb-5" style={{ fontWeight: 800 }}>
                    Ready to transform your{" "}
                    <span className="gradient-text">healthcare workflow?</span>
                  </h2>
                  <p className="text-[17px] text-white/40 mb-10 max-w-xl mx-auto leading-relaxed">
                    Join the platform trusted by providers, patients, and pharmacies.
                    Start managing medications smarter today.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <button
                      onClick={() => navigate("/app")}
                      className="group flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 px-10 py-4 rounded-2xl transition-all cursor-pointer shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02]"
                      style={{ fontWeight: 600 }}
                    >
                      <span className="text-[16px]">Sign In to MedFlow Pro</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Pill className="w-4 h-4 text-white" />
              </div>
              <span className="text-[16px]" style={{ fontWeight: 700 }}>
                MedFlow<span className="text-emerald-400">Pro</span>
              </span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#features" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">Features</a>
              <a href="#portals" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">Portals</a>
              <a href="#stats" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">Metrics</a>
              <a href="#testimonials" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">Reviews</a>
            </div>
            <p className="text-[12px] text-white/15">
              &copy; 2026 MedFlow Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}