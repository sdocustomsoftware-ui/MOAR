import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Building2, User, Briefcase, DollarSign, Home, ArrowRight, ArrowLeft, CheckCircle2, Shield, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/onboarding")({
  component: OnboardingPage,
  head: () => ({
    meta: [
      { title: "New Application — MOAR" },
      { name: "description", content: "Start your mortgage application in under 10 minutes." },
    ],
  }),
});

const STEPS = [
  { id: 1, title: "Personal Information", icon: User, description: "Tell us about yourself" },
  { id: 2, title: "Employment Details", icon: Briefcase, description: "Your income and employment" },
  { id: 3, title: "Property Information", icon: Home, description: "The property you are purchasing" },
  { id: 4, title: "Mortgage Details", icon: DollarSign, description: "Loan amount and preferences" },
  { id: 5, title: "Review & Submit", icon: CheckCircle2, description: "Confirm your application" },
];

function ProgressRing({ progress, size = 64 }: { progress: number; size?: number }) {
  const strokeWidth = 4;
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
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function InputField({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{label}</label>
      <input
        type={type}
        className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
        placeholder={placeholder}
      />
    </div>
  );
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{label}</label>
      <select className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow">
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function StepContent({ step }: { step: number }) {
  switch (step) {
    case 1:
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InputField label="First name" placeholder="Marcus" />
            <InputField label="Last name" placeholder="Johnson" />
          </div>
          <InputField label="Email" placeholder="marcus@email.com" type="email" />
          <InputField label="Phone" placeholder="(905) 555-0147" type="tel" />
          <InputField label="Date of birth" placeholder="1988-06-15" type="date" />
          <SelectField label="Marital status" options={["Single", "Married", "Common-law", "Separated", "Divorced"]} />
        </div>
      );
    case 2:
      return (
        <div className="space-y-4">
          <SelectField label="Employment status" options={["Full-time", "Part-time", "Self-employed", "Contract", "Retired"]} />
          <InputField label="Employer name" placeholder="Niagara Health Systems" />
          <InputField label="Job title" placeholder="Registered Nurse" />
          <InputField label="Annual income" placeholder="$85,000" />
          <InputField label="Years at current job" placeholder="4" type="number" />
          <div className="rounded-lg bg-sage/5 border border-sage/20 p-3">
            <div className="text-xs text-sage font-medium">Pre-qualification estimate</div>
            <div className="text-xs text-muted-foreground mt-0.5">Based on your income, you may qualify for up to $425,000 - $510,000.</div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="space-y-4">
          <InputField label="Property address" placeholder="42 Lakeview Drive, Niagara-on-the-Lake" />
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Purchase price" placeholder="$550,000" />
            <InputField label="Down payment" placeholder="$65,000" />
          </div>
          <SelectField label="Property type" options={["Detached house", "Semi-detached", "Townhouse", "Condo", "Duplex"]} />
          <SelectField label="Purpose" options={["Purchase — primary residence", "Purchase — investment", "Refinance", "Renewal"]} />
          <SelectField label="Occupancy" options={["Owner-occupied", "Rental", "Secondary residence"]} />
        </div>
      );
    case 4:
      return (
        <div className="space-y-4">
          <InputField label="Requested mortgage amount" placeholder="$485,000" />
          <SelectField label="Preferred term" options={["1 year", "2 years", "3 years", "5 years", "7 years", "10 years"]} />
          <SelectField label="Rate type" options={["Fixed", "Variable", "No preference"]} />
          <SelectField label="Amortization" options={["20 years", "25 years", "30 years"]} />
          <SelectField label="Payment frequency" options={["Monthly", "Bi-weekly", "Accelerated bi-weekly", "Weekly"]} />
        </div>
      );
    case 5:
      return (
        <div className="space-y-4">
          <div className="rounded-xl bg-warm p-5 space-y-3">
            {[
              { label: "Applicant", value: "Marcus Johnson" },
              { label: "Property", value: "42 Lakeview Drive, NOTL" },
              { label: "Purchase price", value: "$550,000" },
              { label: "Down payment", value: "$65,000 (11.8%)" },
              { label: "Mortgage amount", value: "$485,000" },
              { label: "Term / Rate", value: "5-year fixed" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-sage/5 border border-sage/20 p-3 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage mt-0.5 shrink-0" />
            <div className="text-xs text-muted-foreground">
              By submitting, you confirm the information is accurate. Your broker Tyler Hibbs will review your application within 24 hours.
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

function OnboardingPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const progress = (currentStep / STEPS.length) * 100;

  const goNext = () => {
    if (currentStep < STEPS.length) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    } else {
      navigate({ to: "/dashboard" });
    }
  };

  const goPrev = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-5 py-8">
      <div className="w-full max-w-lg">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
              <Building2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">MOAR</span>
          </div>

          {/* Progress ring + step info */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative">
              <ProgressRing progress={progress} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-foreground">{currentStep}/{STEPS.length}</span>
              </div>
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-foreground">{STEPS[currentStep - 1].title}</div>
              <div className="text-xs text-muted-foreground">{STEPS[currentStep - 1].description}</div>
            </div>
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2">
            {STEPS.map((step) => (
              <motion.div
                key={step.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step.id === currentStep ? "w-8 bg-navy" :
                  step.id < currentStep ? "w-4 bg-sage" : "w-4 bg-border"
                }`}
                layout
              />
            ))}
          </div>
        </motion.div>

        {/* Form card */}
        <div className="rounded-xl border border-border bg-surface-elevated shadow-clay-lg p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage/5 rounded-full blur-[40px] pointer-events-none" />
          <div className="relative z-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                initial={{ opacity: 0, x: direction * 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -30 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <StepContent step={currentStep} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={goPrev}
            disabled={currentStep === 1}
            className="gap-1 text-muted-foreground"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Button>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button variant="hero" size="sm" onClick={goNext} className="gap-1">
              {currentStep === STEPS.length ? "Submit application" : "Continue"} <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </motion.div>
        </div>

        {/* Security badge */}
        <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
          <Lock className="w-3 h-3" /> 256-bit encrypted. Your data is protected.
        </div>
      </div>
    </div>
  );
}
