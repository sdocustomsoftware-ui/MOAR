import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { DEMO_APPLICATION } from "@/lib/demo-data";
import { CheckCircle2, Circle, Clock, Bell } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/status")({
  component: StatusPage,
  head: () => ({
    meta: [
      { title: "Application Status — MOAR" },
      { name: "description", content: "Track your mortgage application progress in real time." },
    ],
  }),
});

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function StatusPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const app = DEMO_APPLICATION;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Application Status</h1>
          <p className="text-sm text-muted-foreground mt-1">{app.id} — {app.propertyAddress}</p>
        </motion.div>

        {/* Timeline */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-2xl">
          <div className="space-y-0">
            {app.stages.map((stage, i) => (
              <div key={stage.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    stage.status === "completed" ? "bg-navy" :
                    stage.status === "active" ? "bg-sage" : "bg-border"
                  }`}>
                    {stage.status === "completed" ? (
                      <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                    ) : stage.status === "active" ? (
                      <Circle className="w-4 h-4 text-success-foreground" />
                    ) : (
                      <Circle className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  {i < app.stages.length - 1 && (
                    <div className={`w-0.5 h-16 ${
                      stage.status === "completed" ? "bg-navy" : "bg-border"
                    }`} />
                  )}
                </div>
                <div className="pb-8">
                  <div className="flex items-center gap-2">
                    <h3 className={`text-sm font-medium ${
                      stage.status === "upcoming" ? "text-muted-foreground" : "text-foreground"
                    }`}>
                      {stage.name}
                    </h3>
                    {stage.status === "active" && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-sage/20 text-sage">Current</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{stage.description}</p>
                  {stage.completedDate && (
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1.5">
                      <Clock className="w-3 h-3" /> Completed {stage.completedDate}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notification simulation */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-xl border border-sage/30 bg-sage/5 p-5 max-w-2xl">
          <div className="flex items-start gap-3">
            <Bell className="w-4 h-4 text-sage mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-medium text-foreground">Notification preferences</div>
              <p className="text-xs text-muted-foreground mt-0.5">
                You will receive push and email notifications when your application moves to a new stage, when new tasks are assigned, or when your broker leaves a comment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
