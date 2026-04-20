import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { BROKER_CLIENTS, STAGE_LABELS } from "@/lib/demo-data";
import { Plus, FileText, MessageSquare, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/pipeline")({
  component: PipelinePage,
  head: () => ({
    meta: [
      { title: "Pipeline — MOAR" },
      { name: "description", content: "Manage your mortgage pipeline." },
    ],
  }),
});

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function PipelinePage() {
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const clients = BROKER_CLIENTS;
  const filteredClients = selectedStage ? clients.filter(c => c.currentStage === selectedStage) : clients;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Pipeline</h1>
            <p className="text-sm text-muted-foreground mt-1">Kanban view of all client applications</p>
          </div>
          <Button variant="hero" size="sm" className="gap-1.5 self-start">
            <Plus className="w-3.5 h-3.5" /> New client
          </Button>
        </motion.div>

        {/* Stage filters */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedStage(null)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
              !selectedStage ? "bg-navy text-primary-foreground" : "bg-warm text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({clients.length})
          </button>
          {STAGE_LABELS.map((label, i) => {
            const count = clients.filter(c => c.currentStage === i + 1).length;
            return (
              <button
                key={label}
                onClick={() => setSelectedStage(i + 1)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                  selectedStage === i + 1 ? "bg-navy text-primary-foreground" : "bg-warm text-muted-foreground hover:text-foreground"
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </motion.div>

        {/* Kanban cards */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => (
            <div key={client.id} className="rounded-xl border border-border bg-surface-elevated shadow-clay p-5 hover:shadow-clay-hover transition-all duration-200 hover:-translate-y-0.5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-xs font-medium">
                    {client.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{client.clientName}</div>
                    <div className="text-[10px] text-muted-foreground">{client.id}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="text-xs text-muted-foreground mb-3 truncate">{client.propertyAddress}</div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-foreground">${(client.mortgageAmount / 1000).toFixed(0)}K</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  client.currentStage <= 2 ? "bg-warm text-muted-foreground" :
                  client.currentStage <= 4 ? "bg-navy/10 text-navy" :
                  client.currentStage === 5 ? "bg-sage/20 text-sage" : "bg-sage text-success-foreground"
                }`}>
                  {STAGE_LABELS[client.currentStage - 1]}
                </span>
              </div>
              {/* Stage progress bar */}
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5,6].map((n) => (
                  <div key={n} className={`flex-1 h-1.5 rounded-full ${n <= client.currentStage ? "bg-navy" : "bg-border"}`} />
                ))}
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-border/50">
                <Button variant="ghost" size="sm" className="text-[10px] gap-1 h-7 px-2">
                  <Plus className="w-3 h-3" /> Task
                </Button>
                <Button variant="ghost" size="sm" className="text-[10px] gap-1 h-7 px-2">
                  <MessageSquare className="w-3 h-3" /> Note
                </Button>
                <Button variant="ghost" size="sm" className="text-[10px] gap-1 h-7 px-2">
                  <FileText className="w-3 h-3" /> Docs
                </Button>
                <div className="ml-auto text-[10px] text-muted-foreground">{client.lastUpdated}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
