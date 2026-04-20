import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useTransform, useSpring, useInView, animate } from "framer-motion";
import { ArrowRight, Shield, Clock, FileText, Users, CheckCircle2, Phone, Mail, MapPin, ChevronRight, Lock, Eye, Zap, BarChart3, Building2, Star, TrendingUp, Award, HeartHandshake, Briefcase, Target, Layers, Fingerprint, ShieldCheck, Globe, Sparkles, ArrowDown, Home, Key, Landmark, PiggyBank, Calculator, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";
import moarLogoDark from "@/assets/moar-logo-dark-wide.png";
import moarLogoLight from "@/assets/moar-logo-light-wide.png";

/* Unsplash images */
const IMAGES = {
  heroHome: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  heroFamily: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  niagaraSkyline: "https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?w=800&q=80",
  modernOffice: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  happyCouple: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee?w=600&q=80",
  mobileApp: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
  signing: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
  suburb: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
  cityscape: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  interior: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
  teamWork: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  handshake: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

function SectionWrapper({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={stagger}
      className={`px-5 md:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </motion.section>
  );
}

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const numericPart = target.replace(/[^0-9.]/g, "");
    const prefix = target.replace(/[0-9.].*/g, "");
    const num = parseFloat(numericPart);
    if (isNaN(num)) { setDisplay(target); return; }
    const controls = animate(0, num, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        setDisplay(prefix + (num >= 100 ? Math.round(v).toLocaleString() : v.toFixed(1).replace(/\.0$/, "")));
      },
    });
    return () => controls.stop();
  }, [isInView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function ProgressRing({ progress, size = 120, strokeWidth = 6 }: { progress: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle className="progress-ring-track" cx={size/2} cy={size/2} r={radius} />
      <motion.circle
        className="progress-ring-fill"
        cx={size/2} cy={size/2} r={radius}
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-clay" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between h-16 px-5 md:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="relative h-9 w-[188px]"
          >
            <img src={moarLogoLight} alt="MOAR" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${scrolled ? "opacity-0" : "opacity-100"}`} width={1584} height={672} fetchPriority="high" />
            <img src={moarLogoDark} alt="MOAR" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${scrolled ? "opacity-100" : "opacity-0"}`} width={1584} height={672} fetchPriority="high" />
          </motion.div>
        </Link>
        <div className={`hidden md:flex items-center gap-8 text-sm ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>
          {["process", "features", "security", "contact"].map((item) => (
            <motion.a
              key={item}
              href={`#${item}`}
              whileHover={{ y: -1 }}
              className={`transition-colors capitalize ${scrolled ? "hover:text-foreground" : "hover:text-white"}`}
            >
              {item}
            </motion.a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm" className={`${scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white"}`}>Sign in</Button>
          </Link>
          <Link to="/signup">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button size="sm" className="bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)] text-white shadow-lg hover:shadow-xl transition-all">Get started</Button>
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

/* ===== HERO — Full-bleed cinematic split ===== */
function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [2, -2]);
  const rotateY = useTransform(mouseX, [-300, 300], [-2, 2]);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full background image with overlay */}
      <div className="absolute inset-0">
        <img src={IMAGES.heroHome} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.03_260/0.95)] via-[oklch(0.15_0.04_260/0.88)] to-[oklch(0.18_0.03_260/0.65)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.02_260/0.6)] via-transparent to-[oklch(0.12_0.03_260/0.3)]" />
      </div>

      {/* Animated gradient orbs */}
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-[5%] w-[500px] h-[500px] rounded-full bg-[oklch(0.55_0.15_230/0.15)] blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -25, 20, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[oklch(0.60_0.12_155/0.12)] blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 md:px-8 lg:px-12 pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-md px-4 py-2 text-xs text-white/80 mb-7"
            >
              <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                <Sparkles className="w-3.5 h-3.5 text-[oklch(0.78_0.12_85)]" />
              </motion.div>
              Built for Niagara mortgage professionals
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-[4rem] font-bold leading-[1.05] tracking-tight text-white text-balance"
            >
              Your dream home,{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-[oklch(0.78_0.12_85)] via-[oklch(0.72_0.12_155)] to-[oklch(0.72_0.12_230)] bg-clip-text text-transparent">
                  one calm step
                </span>
              </span>{" "}
              at a time.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 text-lg md:text-xl text-white/65 max-w-lg leading-relaxed"
            >
              Canada's most transparent mortgage portal. See every stage, upload documents securely, and close faster — all from one beautiful dashboard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link to="/signup">
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="h-13 px-8 text-base font-semibold bg-gradient-to-r from-[oklch(0.78_0.12_85)] to-[oklch(0.72_0.14_65)] text-[oklch(0.15_0.03_260)] shadow-[0_8px_32px_oklch(0.78_0.12_85/0.3)] hover:shadow-[0_12px_40px_oklch(0.78_0.12_85/0.4)] transition-all gap-2 border-0">
                    Start your application <ArrowRight className="w-4.5 h-4.5" />
                  </Button>
                </motion.div>
              </Link>
              <a href="#process">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" className="h-13 px-8 text-base bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/15 transition-all">
                    See how it works
                  </Button>
                </motion.div>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/50"
            >
              <span className="flex items-center gap-2"><Lock className="w-3.5 h-3.5 text-[oklch(0.72_0.12_155)]" /> Bank-level encryption</span>
              <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-[oklch(0.78_0.12_85)]" /> 10-minute application</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-[oklch(0.72_0.12_230)]" /> PIPEDA compliant</span>
            </motion.div>
          </div>

          {/* Right — Floating dashboard card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              mouseX.set(e.clientX - rect.left - rect.width / 2);
              mouseY.set(e.clientY - rect.top - rect.height / 2);
            }}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            style={{ rotateX: springX, rotateY: springY, perspective: 1200 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glass card */}
              <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 p-7 shadow-[0_20px_60px_oklch(0_0_0/0.4)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)] flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[oklch(0.72_0.12_155/0.4)]"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Application Progress</div>
                    <div className="text-xs text-white/50">Stage 2 of 6 — Document Collection</div>
                  </div>
                </div>
                <div className="w-full rounded-full h-2 mb-6 overflow-hidden bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[oklch(0.78_0.12_85)] to-[oklch(0.72_0.12_155)]"
                    initial={{ width: 0 }}
                    animate={{ width: "33%" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                  />
                </div>
                <div className="space-y-2.5">
                  {[
                    { text: "Application submitted", done: true },
                    { text: "Upload bank statements", done: false },
                    { text: "Employment verification", done: false },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.15, duration: 0.4 }}
                      className="flex items-center gap-3 py-2.5 px-3 rounded-lg bg-white/5 border border-white/8"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${item.done ? "bg-gradient-to-br from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)]" : "border-2 border-white/20"}`}>
                        {item.done && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className={`text-sm ${item.done ? "text-white/40 line-through" : "text-white/80"}`}>{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.8, type: "spring" }}
                className="absolute -bottom-5 -left-6 bg-white rounded-xl shadow-[0_12px_40px_oklch(0_0_0/0.15)] p-3 flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.16_155)] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Document approved</div>
                  <div className="text-[10px] text-muted-foreground">T4 Tax slip verified</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 2.1, type: "spring" }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)] text-white rounded-xl px-4 py-2 flex items-center gap-2 text-xs font-medium shadow-[0_8px_24px_oklch(0.28_0.06_260/0.3)]"
              >
                <Lock className="w-3 h-3" /> 256-bit encrypted
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — animated arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ===== Trust Bar ===== */
function TrustBar() {
  const stats = [
    { value: "$2.1", suffix: "B+", label: "Mortgages funded", icon: PiggyBank },
    { value: "3,400", suffix: "+", label: "Happy homeowners", icon: Home },
    { value: "98", suffix: "%", label: "Client satisfaction", icon: Star },
    { value: "24", suffix: "hrs", label: "Average pre-approval", icon: Clock },
  ];
  return (
    <SectionWrapper className="py-16 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            whileHover={{ y: -3, scale: 1.02 }}
            className="text-center p-5 rounded-2xl bg-gradient-to-br from-white to-[oklch(0.97_0.01_80)] border border-border/60 shadow-clay"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[oklch(0.28_0.06_260/0.08)] to-[oklch(0.72_0.12_230/0.08)] flex items-center justify-center mx-auto mb-3">
              <s.icon className="w-5 h-5 text-[oklch(0.38_0.08_260)]" />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
              <AnimatedCounter target={s.value} suffix={s.suffix} />
            </div>
            <div className="text-xs text-muted-foreground mt-1 font-medium">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== Problem Section with Image ===== */
function ProblemSection() {
  return (
    <SectionWrapper className="py-20 md:py-28" id="why">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <motion.div variants={fadeUp}>
          <span className="text-xs uppercase tracking-widest text-[oklch(0.70_0.16_25)] font-semibold">The problem</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight text-balance">
            Mortgages shouldn't feel like{" "}
            <span className="bg-gradient-to-r from-[oklch(0.70_0.16_25)] to-[oklch(0.65_0.20_15)] bg-clip-text text-transparent">chaos.</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
            Scattered emails, missing documents, radio silence. The traditional process is broken.
          </p>
          <div className="mt-10 space-y-5">
            {[
              { icon: FileText, title: "Lost documents", desc: "Important files buried in email threads and text messages", color: "from-[oklch(0.70_0.16_25/0.15)] to-[oklch(0.70_0.16_25/0.05)]" },
              { icon: Eye, title: "Zero visibility", desc: "No idea what stage your application is at", color: "from-[oklch(0.72_0.12_230/0.15)] to-[oklch(0.72_0.12_230/0.05)]" },
              { icon: Clock, title: "Endless waiting", desc: "Days of silence with no updates", color: "from-[oklch(0.78_0.14_85/0.15)] to-[oklch(0.78_0.14_85/0.05)]" },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ x: 4 }}
                className={`flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r ${item.color} border border-border/40`}
              >
                <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[oklch(0.45_0.08_260)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fadeScale} className="relative">
          <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_oklch(0_0_0/0.12)]">
            <img src={IMAGES.signing} alt="Stressful paperwork" className="w-full h-80 md:h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.03_260/0.5)] to-transparent rounded-2xl" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-lg rounded-xl p-4 shadow-lg border border-white/50"
          >
            <div className="text-sm font-semibold text-foreground">Average Canadian experience</div>
            <div className="text-xs text-muted-foreground mt-1">42 days · 23 emails · 5 phone calls · endless stress</div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Solution Section ===== */
function SolutionSection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <div className="rounded-3xl overflow-hidden relative">
        {/* Rich gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.22_0.05_260)] via-[oklch(0.25_0.06_240)] to-[oklch(0.20_0.04_280)]" />
        <motion.div
          animate={{ x: [0, 20, -10, 0], y: [0, -10, 15, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-[oklch(0.55_0.15_155/0.1)] blur-[80px] pointer-events-none"
        />

        <div className="relative z-10 p-8 md:p-16">
          <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center">
            <span className="text-xs uppercase tracking-widest text-[oklch(0.78_0.12_85)] font-semibold">The solution</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white tracking-tight text-balance">
              One calm place for your entire mortgage journey.
            </h2>
            <p className="mt-4 text-white/60 leading-relaxed text-lg">
              Real-time updates, clear task lists, secure uploads, and direct broker access — all in one portal.
            </p>
          </motion.div>

          <motion.div variants={stagger} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: BarChart3, label: "Live tracking", gradient: "from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)]" },
              { icon: FileText, label: "Smart uploads", gradient: "from-[oklch(0.72_0.12_230)] to-[oklch(0.55_0.15_230)]" },
              { icon: Shield, label: "Bank security", gradient: "from-[oklch(0.78_0.12_85)] to-[oklch(0.70_0.14_65)]" },
              { icon: Users, label: "Direct access", gradient: "from-[oklch(0.72_0.10_300)] to-[oklch(0.58_0.14_300)]" },
            ].map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.03 }}
                className="rounded-xl bg-white/8 backdrop-blur-md border border-white/10 p-5 text-center group"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-sm font-semibold text-white">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Process / 6 Stages with Images ===== */
function ProcessSection() {
  const stages = [
    { num: "01", title: "Application", desc: "Complete a guided form at your own pace.", gradient: "from-[oklch(0.78_0.12_85/0.12)] to-transparent", accent: "oklch(0.78_0.12_85)" },
    { num: "02", title: "Document Collection", desc: "Upload docs with clear checklists.", gradient: "from-[oklch(0.72_0.12_155/0.12)] to-transparent", accent: "oklch(0.72_0.12_155)" },
    { num: "03", title: "Review & Submission", desc: "Broker reviews and submits to lenders.", gradient: "from-[oklch(0.72_0.12_230/0.12)] to-transparent", accent: "oklch(0.72_0.12_230)" },
    { num: "04", title: "Lender Processing", desc: "Track as the lender underwrites.", gradient: "from-[oklch(0.72_0.10_300/0.12)] to-transparent", accent: "oklch(0.72_0.10_300)" },
    { num: "05", title: "Approval & Conditions", desc: "See conditions and check them off.", gradient: "from-[oklch(0.70_0.16_25/0.12)] to-transparent", accent: "oklch(0.70_0.16_25)" },
    { num: "06", title: "Closing & Funding", desc: "Final signing and keys in hand.", gradient: "from-[oklch(0.68_0.10_155/0.15)] to-transparent", accent: "oklch(0.68_0.10_155)" },
  ];
  return (
    <SectionWrapper className="py-20 md:py-28" id="process">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_230)] font-semibold">Your journey</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Six clear stages. <span className="bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.55_0.15_230)] bg-clip-text text-transparent">Zero surprises.</span>
        </h2>
      </motion.div>
      <motion.div variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {stages.map((s) => (
          <motion.div
            key={s.num}
            variants={fadeUp}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className={`group rounded-2xl border border-border/60 bg-gradient-to-br ${s.gradient} bg-white p-6 shadow-clay hover:shadow-clay-hover transition-all duration-300 relative overflow-hidden`}
          >
            <div className="absolute top-0 left-0 w-full h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ background: `linear-gradient(90deg, ${s.accent}, transparent)` }} />
            <span className="text-2xl font-bold" style={{ color: s.accent, opacity: 0.3 }}>{s.num}</span>
            <h3 className="mt-2 font-bold text-foreground text-lg">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            <motion.div className="mt-4 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: s.accent }}>
              Learn more <ArrowRight className="w-3 h-3" />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== Features with rich cards ===== */
function FeaturesSection() {
  const features = [
    { icon: BarChart3, title: "Real-time status tracker", desc: "Always know exactly where your application stands.", gradient: "from-[oklch(0.72_0.12_230)] to-[oklch(0.55_0.15_260)]", img: IMAGES.modernOffice },
    { icon: FileText, title: "Smart document uploads", desc: "Drag-and-drop with auto categorization.", gradient: "from-[oklch(0.72_0.12_155)] to-[oklch(0.55_0.14_155)]", img: IMAGES.interior },
    { icon: CheckCircle2, title: "Dynamic task lists", desc: "Auto-updating to-dos as you progress.", gradient: "from-[oklch(0.78_0.12_85)] to-[oklch(0.70_0.14_65)]", img: IMAGES.teamWork },
    { icon: Users, title: "Broker collaboration", desc: "Direct messaging and file sharing.", gradient: "from-[oklch(0.72_0.10_300)] to-[oklch(0.55_0.14_300)]", img: IMAGES.handshake },
    { icon: Shield, title: "Bank-level security", desc: "256-bit encryption, PIPEDA compliance.", gradient: "from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)]", img: IMAGES.cityscape },
    { icon: Phone, title: "Mobile-first design", desc: "Upload and check status from anywhere.", gradient: "from-[oklch(0.70_0.16_25)] to-[oklch(0.60_0.18_15)]", img: IMAGES.mobileApp },
  ];
  return (
    <SectionWrapper className="py-20 md:py-28" id="features">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_155)] font-semibold">Features</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Everything you need. <span className="bg-gradient-to-r from-[oklch(0.72_0.12_155)] to-[oklch(0.72_0.12_230)] bg-clip-text text-transparent">Nothing you don't.</span>
        </h2>
      </motion.div>
      <motion.div variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            className="group rounded-2xl border border-border/60 bg-white overflow-hidden shadow-clay hover:shadow-clay-hover transition-all"
          >
            <div className="h-36 relative overflow-hidden">
              <img src={f.img} alt={f.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className={`absolute top-3 left-3 w-10 h-10 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center shadow-lg`}>
                <f.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== Dashboard Preview ===== */
function DashboardPreview() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_230)] font-semibold">Your portal</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          A dashboard designed for <span className="bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.72_0.12_230)] bg-clip-text text-transparent">clarity.</span>
        </h2>
      </motion.div>
      <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-gradient-to-br from-white to-[oklch(0.97_0.01_80)] shadow-clay-lg p-4 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[oklch(0.72_0.12_155/0.06)] rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[oklch(0.72_0.12_230/0.05)] rounded-full blur-[60px] pointer-events-none" />
        <div className="grid md:grid-cols-3 gap-6 relative z-10">
          <div className="md:col-span-2 space-y-4">
            <div className="rounded-xl bg-gradient-to-r from-[oklch(0.97_0.01_80)] to-white border border-border/40 p-5">
              <div className="text-sm font-semibold text-foreground mb-3">Application Progress</div>
              <div className="flex items-center gap-2">
                {[1,2,3,4,5,6].map((n) => (
                  <div key={n} className="flex-1">
                    <motion.div
                      className={`h-3 rounded-full ${n <= 2 ? "bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)]" : "bg-border"}`}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + n * 0.1, duration: 0.4 }}
                    />
                    <div className="text-[10px] text-muted-foreground mt-1.5 text-center font-medium">
                      {["App", "Docs", "Review", "Lender", "Approval", "Close"][n-1]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-r from-[oklch(0.97_0.01_80)] to-white border border-border/40 p-5">
              <div className="text-sm font-semibold text-foreground mb-3">Pending Tasks</div>
              <div className="space-y-2">
                {["Upload bank statements", "Employment letter", "Purchase agreement"].map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-lg bg-white border border-border/40 shadow-sm"
                  >
                    <div className="w-5 h-5 rounded border-2 border-[oklch(0.72_0.12_230/0.4)]" />
                    <span className="text-sm text-foreground">{t}</span>
                    <span className="ml-auto text-xs text-muted-foreground font-medium">{["Apr 18", "Apr 20", "Apr 22"][i]}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl bg-gradient-to-br from-[oklch(0.28_0.06_260)] to-[oklch(0.35_0.08_240)] p-5 text-center text-white">
              <div className="text-sm font-semibold mb-3 text-white/80">Progress</div>
              <div className="flex justify-center">
                <div className="relative">
                  <ProgressRing progress={33} size={100} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">33%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-border/40 p-5 shadow-sm">
              <div className="text-sm font-semibold text-foreground mb-3">Your Broker</div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)] flex items-center justify-center text-white text-sm font-bold shadow-md">TH</div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Tyler Hibbs</div>
                  <div className="text-xs text-muted-foreground">Mortgage Agent, Level 2</div>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[oklch(0.72_0.12_155/0.12)] to-[oklch(0.72_0.12_155/0.04)] border border-[oklch(0.72_0.12_155/0.2)] p-5">
              <div className="text-sm font-semibold text-foreground mb-1">Next step</div>
              <div className="text-xs text-muted-foreground">Upload your 90-day bank statements to continue.</div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== Security ===== */
function SecuritySection() {
  return (
    <SectionWrapper className="py-20 md:py-28" id="security">
      <div className="rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.15_0.04_260)] via-[oklch(0.18_0.05_240)] to-[oklch(0.12_0.03_280)]" />
        <motion.div
          animate={{ x: [0, 15, -10, 0], y: [0, -15, 10, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[20%] left-[20%] w-[300px] h-[300px] rounded-full bg-[oklch(0.55_0.15_155/0.08)] blur-[80px] pointer-events-none"
        />

        <div className="relative z-10 p-8 md:p-16">
          <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Lock className="w-8 h-8 mx-auto mb-4 text-[oklch(0.78_0.12_85)]" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Your data is protected at every level.
            </h2>
            <p className="mt-4 text-white/55 leading-relaxed text-lg">
              Enterprise-grade security meeting and exceeding Canadian privacy regulations.
            </p>
          </motion.div>
          <motion.div variants={stagger} className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Lock, title: "256-bit encryption", desc: "AES-256 for all data", gradient: "from-[oklch(0.78_0.12_85)] to-[oklch(0.70_0.14_65)]" },
              { icon: Shield, title: "PIPEDA compliant", desc: "Canadian privacy law", gradient: "from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)]" },
              { icon: Fingerprint, title: "OSFI regulated", desc: "Federal oversight", gradient: "from-[oklch(0.72_0.12_230)] to-[oklch(0.55_0.15_230)]" },
              { icon: ShieldCheck, title: "FCAC aligned", desc: "Consumer protection", gradient: "from-[oklch(0.72_0.10_300)] to-[oklch(0.55_0.14_300)]" },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} whileHover={{ y: -4 }} className="text-center">
                <div className={`w-13 h-13 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-sm text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-white/50">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-3">
            {["PIPEDA", "OSFI", "FCAC", "SOC 2 Ready", "AES-256", "TLS 1.3"].map((badge) => (
              <span key={badge} className="text-[10px] font-semibold px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/60">
                {badge}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Broker Section with Image ===== */
function BrokerSection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <motion.div variants={fadeUp}>
          <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_155)] font-semibold">For brokers</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            A pipeline built for{" "}
            <span className="bg-gradient-to-r from-[oklch(0.72_0.12_155)] to-[oklch(0.72_0.12_230)] bg-clip-text text-transparent">modern brokers.</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Manage every client from a single dashboard. Trigger tasks, track documents, and close deals faster.
          </p>
          <div className="mt-8 space-y-3">
            {[
              "Kanban-style pipeline across all six stages",
              "One-click task triggers for client action items",
              "Internal notes and team collaboration",
              "Real-time document and status tracking",
            ].map((item) => (
              <motion.div key={item} className="flex items-start gap-3" whileHover={{ x: 4 }}>
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/login">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button className="gap-2 bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)] text-white shadow-lg">
                  Try the broker dashboard <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
        <motion.div variants={fadeScale} className="relative">
          <div className="rounded-2xl overflow-hidden shadow-clay-lg">
            <img src={IMAGES.teamWork} alt="Broker team collaboration" className="w-full h-64 object-cover" />
          </div>
          <div className="mt-4 rounded-2xl border border-border/60 bg-white p-5 shadow-clay">
            <div className="text-sm font-semibold text-foreground mb-4">Active Pipeline</div>
            <div className="space-y-2.5">
              {[
                { name: "Marcus Johnson", stage: "Document Collection", amount: "$485K", gradient: "from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)]" },
                { name: "Sarah Chen", stage: "Lender Processing", amount: "$620K", gradient: "from-[oklch(0.72_0.12_230)] to-[oklch(0.55_0.15_230)]" },
                { name: "David & Priya Patel", stage: "Approval", amount: "$390K", gradient: "from-[oklch(0.78_0.12_85)] to-[oklch(0.70_0.14_65)]" },
              ].map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-3 py-3 px-4 rounded-xl bg-[oklch(0.975_0.004_80)] border border-border/40 cursor-pointer"
                >
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                    {c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground truncate">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.amount}</div>
                  </div>
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[oklch(0.95_0.01_80)] text-muted-foreground border border-border/40">{c.stage}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Comparison ===== */
function ComparisonSection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Why MOAR</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Traditional process vs. <span className="bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.72_0.12_155)] bg-clip-text text-transparent">MOAR.</span>
        </h2>
      </motion.div>
      <motion.div variants={fadeUp} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Old way */}
        <div className="rounded-2xl border border-[oklch(0.70_0.16_25/0.3)] bg-gradient-to-br from-[oklch(0.70_0.16_25/0.06)] to-white p-7">
          <div className="text-xs uppercase tracking-widest text-[oklch(0.70_0.16_25)] font-semibold mb-4">Traditional</div>
          <div className="space-y-3">
            {["Scattered across email & text", "No visibility into progress", "Days without any updates", "Paper-heavy, printer-required", "Anxiety-inducing experience"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-5 h-5 rounded-full bg-[oklch(0.70_0.16_25/0.15)] flex items-center justify-center shrink-0">
                  <span className="text-[oklch(0.70_0.16_25)] text-xs">✕</span>
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
        {/* MOAR way */}
        <div className="rounded-2xl border border-[oklch(0.72_0.12_155/0.3)] bg-gradient-to-br from-[oklch(0.72_0.12_155/0.06)] to-white p-7 shadow-[0_4px_20px_oklch(0.72_0.12_155/0.08)]">
          <div className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_155)] font-semibold mb-4">With MOAR</div>
          <div className="space-y-3">
            {["One organized portal", "Real-time progress at every stage", "Instant notifications & updates", "100% digital, mobile-first", "Calm, transparent, stress-free"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-foreground font-medium">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== SaaS Section ===== */
function SaaSSection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <div className="rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0">
          <img src={IMAGES.cityscape} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.04_260/0.92)] to-[oklch(0.15_0.04_260/0.85)]" />
        </div>
        <div className="relative z-10 p-8 md:p-16 text-center">
          <motion.div variants={fadeUp}>
            <span className="text-xs uppercase tracking-widest text-[oklch(0.78_0.12_85)] font-semibold">SaaS / PaaS ready</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              White-label this for your brokerage.
            </h2>
            <p className="mt-4 text-white/55 leading-relaxed text-lg max-w-2xl mx-auto">
              Built from the ground up as a multi-tenant platform. Add your brand, connect your lenders, and launch your own client portal.
            </p>
          </motion.div>
          <motion.div variants={stagger} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: "White-label", desc: "Your brand, your portal" },
              { label: "Multi-tenant", desc: "Isolated client data" },
              { label: "API-first", desc: "Integrate with any CRM" },
              { label: "Compliance built-in", desc: "PIPEDA, OSFI, FCAC" },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeUp} whileHover={{ y: -3 }} className="rounded-xl bg-white/8 backdrop-blur-md border border-white/10 p-4 text-center">
                <div className="text-sm font-semibold text-white">{item.label}</div>
                <div className="text-xs text-white/50 mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Testimonials ===== */
function TestimonialSection() {
  const testimonials = [
    { name: "Jessica & Mark W.", location: "Niagara Falls, ON", text: "We could see exactly where our application was at every moment. The whole experience felt premium and professional.", img: IMAGES.happyCouple },
    { name: "Ryan Campbell", location: "St. Catharines, ON", text: "As a first-time buyer, I had no idea what to expect. The step-by-step checklist made everything clear.", img: IMAGES.heroFamily },
    { name: "Christine Liu", location: "Hamilton, ON", text: "The portal Tyler uses is unlike anything I've seen. Clean, fast, and it actually reduced my stress.", img: IMAGES.suburb },
  ];
  return (
    <SectionWrapper className="py-20 md:py-28">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-[oklch(0.78_0.12_85)] font-semibold">Client stories</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          What our clients say.
        </h2>
      </motion.div>
      <motion.div variants={stagger} className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <motion.div
            key={t.name}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            className="group rounded-2xl border border-border/60 bg-white overflow-hidden shadow-clay hover:shadow-clay-hover transition-all"
          >
            <div className="h-40 relative overflow-hidden">
              <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
            </div>
            <div className="p-6 -mt-8 relative">
              <div className="flex items-center gap-1 mb-3">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-[oklch(0.78_0.12_85)] text-[oklch(0.78_0.12_85)]" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed">{t.text}</p>
              <div className="mt-4 pt-4 border-t border-border/40">
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.location}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== Roadmap ===== */
function RoadmapSection() {
  const upcoming = [
    { icon: Zap, title: "Automated checklists", desc: "AI-generated document requirements", gradient: "from-[oklch(0.78_0.12_85)] to-[oklch(0.70_0.14_65)]" },
    { icon: Layers, title: "Conditional workflows", desc: "Smart branching based on lender type", gradient: "from-[oklch(0.72_0.12_230)] to-[oklch(0.55_0.15_230)]" },
    { icon: Target, title: "E-signature", desc: "Sign digitally, zero printing", gradient: "from-[oklch(0.72_0.12_155)] to-[oklch(0.60_0.14_155)]" },
    { icon: HeartHandshake, title: "CRM sync", desc: "Seamless integration", gradient: "from-[oklch(0.72_0.10_300)] to-[oklch(0.55_0.14_300)]" },
    { icon: Briefcase, title: "SOC 2 certification", desc: "Enterprise compliance", gradient: "from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)]" },
    { icon: Award, title: "Advanced RBAC", desc: "Granular role-based access", gradient: "from-[oklch(0.70_0.16_25)] to-[oklch(0.60_0.18_15)]" },
  ];
  return (
    <SectionWrapper className="py-20 md:py-28" id="roadmap">
      <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.10_300)] font-semibold">Coming soon</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Built for where the industry is heading.
        </h2>
      </motion.div>
      <motion.div variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {upcoming.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            className="rounded-2xl border border-border/60 bg-white p-6 shadow-clay hover:shadow-clay-hover transition-all group relative overflow-hidden"
          >
            <span className="absolute top-4 right-4 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[oklch(0.72_0.12_155/0.1)] text-[oklch(0.60_0.14_155)]">Phase 2</span>
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
              <item.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-foreground">{item.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

/* ===== About Tyler ===== */
function AboutSection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <motion.div variants={fadeUp}>
          <span className="text-xs uppercase tracking-widest text-[oklch(0.78_0.12_85)] font-semibold">Your broker</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Tyler Hibbs, <span className="bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.72_0.12_230)] bg-clip-text text-transparent">Mortgage Agent Level 2.</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            President's Emerald Club award winner, under-40 rising star, and one of Niagara's most trusted mortgage professionals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["President's Emerald Club 2025", "Rising Star 2025", "Award of Excellence"].map((badge) => (
              <motion.span
                key={badge}
                whileHover={{ y: -2, scale: 1.02 }}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-[oklch(0.78_0.12_85/0.12)] to-[oklch(0.78_0.12_85/0.04)] border border-[oklch(0.78_0.12_85/0.2)] text-foreground"
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fadeScale} className="flex justify-center">
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-clay-lg relative"
          >
            <img src={IMAGES.handshake} alt="Tyler Hibbs" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.04_260/0.8)] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-lg font-bold text-white">Tyler Hibbs</div>
              <div className="text-sm text-white/70">Mortgage Architects</div>
              <div className="text-xs text-white/50 mt-0.5">Niagara Region, Ontario</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ===== FAQ ===== */
function FAQSection() {
  const faqs = [
    { q: "How long does the application take?", a: "Most clients complete their initial application in under 10 minutes. The full process typically takes 15-30 business days." },
    { q: "Is my data secure?", a: "Absolutely. We use 256-bit AES encryption for all data at rest and TLS 1.3 for data in transit. PIPEDA compliant." },
    { q: "Can I upload documents from my phone?", a: "Yes. MOAR is fully mobile-responsive. Take photos and upload instantly." },
    { q: "What if I have questions during the process?", a: "Message your broker directly through the portal at any time." },
    { q: "Do I need to create an account?", a: "Your broker will invite you with a secure link. Create a password and get immediate access." },
  ];
  return (
    <SectionWrapper className="py-20 md:py-28" id="faq">
      <div className="rounded-3xl bg-gradient-to-br from-[oklch(0.97_0.01_80)] to-[oklch(0.94_0.02_75)] border border-border/40 p-8 md:p-14">
        <motion.div variants={fadeUp} className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Questions</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Frequently asked questions.
          </h2>
        </motion.div>
        <motion.div variants={stagger} className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq) => (
            <motion.details key={faq.q} variants={fadeUp} className="group rounded-xl border border-border/60 bg-white shadow-sm hover:shadow-clay transition-shadow">
              <summary className="flex items-center justify-between cursor-pointer p-5 text-sm font-semibold text-foreground list-none">
                {faq.q}
                <ChevronRight className="w-4 h-4 text-muted-foreground transition-transform group-open:rotate-90 duration-200" />
              </summary>
              <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ===== CTA ===== */
function CTASection() {
  return (
    <SectionWrapper className="py-20 md:py-28">
      <div className="rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0">
          <img src={IMAGES.suburb} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.04_260/0.92)] to-[oklch(0.18_0.04_260/0.85)]" />
        </div>
        <div className="relative z-10 p-10 md:p-20 text-center">
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
              Ready to experience a better mortgage process?
            </h2>
            <p className="mt-5 text-white/55 leading-relaxed text-lg max-w-xl mx-auto">
              Join thousands of Canadians who simplified their path to home ownership.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/signup">
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="h-13 px-8 text-base font-semibold bg-gradient-to-r from-[oklch(0.78_0.12_85)] to-[oklch(0.72_0.14_65)] text-[oklch(0.15_0.03_260)] shadow-[0_8px_32px_oklch(0.78_0.12_85/0.3)] gap-2 border-0">
                    Start your application <ArrowRight className="w-4.5 h-4.5" />
                  </Button>
                </motion.div>
              </Link>
              <a href="#contact">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" className="h-13 px-8 text-base bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/15">
                    Talk to Tyler
                  </Button>
                </motion.div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Contact ===== */
function ContactSection() {
  return (
    <SectionWrapper className="py-20 md:py-28" id="contact">
      <div className="grid md:grid-cols-2 gap-14">
        <motion.div variants={fadeUp}>
          <span className="text-xs uppercase tracking-widest text-[oklch(0.72_0.12_230)] font-semibold">Get in touch</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground tracking-tight">
            Let's start the conversation.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Whether you're buying your first home or refinancing, Tyler is here for every step.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: Phone, text: "(905) 555-0100" },
              { icon: Mail, text: "tyler@niagaramtgs.com" },
              { icon: MapPin, text: "Niagara Region, Ontario, Canada" },
            ].map((c) => (
              <div key={c.text} className="flex items-center gap-3 text-sm">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[oklch(0.28_0.06_260/0.08)] to-[oklch(0.72_0.12_230/0.08)] flex items-center justify-center">
                  <c.icon className="w-4 h-4 text-[oklch(0.45_0.08_260)]" />
                </div>
                <span className="text-foreground">{c.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-border/40 flex flex-wrap gap-2">
            {["PIPEDA", "OSFI", "FCAC", "Encrypted", "Secure Auth"].map((b) => (
              <span key={b} className="text-[10px] font-semibold px-3 py-1.5 rounded-full bg-[oklch(0.95_0.01_80)] border border-border/60 text-muted-foreground flex items-center gap-1.5">
                <Shield className="w-2.5 h-2.5" /> {b}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="rounded-2xl border border-border/60 bg-gradient-to-br from-white to-[oklch(0.97_0.01_80)] shadow-clay p-7">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">First name</label>
                <input className="w-full rounded-xl border border-border/60 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-[oklch(0.72_0.12_230/0.3)] transition-shadow" placeholder="Jane" />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Last name</label>
                <input className="w-full rounded-xl border border-border/60 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-[oklch(0.72_0.12_230/0.3)] transition-shadow" placeholder="Smith" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Email</label>
              <input className="w-full rounded-xl border border-border/60 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-[oklch(0.72_0.12_230/0.3)] transition-shadow" placeholder="jane@example.com" type="email" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Message</label>
              <textarea rows={4} className="w-full rounded-xl border border-border/60 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-[oklch(0.72_0.12_230/0.3)] resize-none transition-shadow" placeholder="Tell us about your mortgage needs..." />
            </div>
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button className="w-full h-12 bg-gradient-to-r from-[oklch(0.28_0.06_260)] to-[oklch(0.42_0.10_230)] text-white shadow-lg font-semibold">Send message</Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ===== Footer ===== */
function Footer() {
  return (
    <footer className="border-t border-border/40 mt-12">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <img src={moarLogoDark} alt="MOAR" className="h-8 w-auto" width={1584} height={672} loading="lazy" />
            <span className="text-xs text-muted-foreground ml-1">by Mortgage Architects</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground font-medium">
            <a href="#process" className="hover:text-navy transition-colors">Process</a>
            <a href="#features" className="hover:text-navy transition-colors">Features</a>
            <a href="#security" className="hover:text-navy transition-colors">Security</a>
            <a href="#faq" className="hover:text-navy transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-navy transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs text-muted-foreground">© 2026 Mortgage Architects. All rights reserved. Brokerage #12728.</p>
            <p className="text-[10px] text-muted-foreground/70 mt-1">
              Designed & developed by{" "}
              <a href="https://www.softwaredevelopmentontario.ca" target="_blank" rel="noopener noreferrer" className="text-navy hover:underline font-medium">
                SDO Custom Softwares
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> 256-bit encrypted</span>
            <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> PIPEDA compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="space-y-0">
        <HeroSection />
        <TrustBar />
        <ProblemSection />
        <SolutionSection />
        <ProcessSection />
        <FeaturesSection />
        <DashboardPreview />
        <SecuritySection />
        <BrokerSection />
        <ComparisonSection />
        <SaaSSection />
        <TestimonialSection />
        <RoadmapSection />
        <AboutSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
