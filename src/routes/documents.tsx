import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { DEMO_APPLICATION } from "@/lib/demo-data";
import { Upload, FileText, CheckCircle2, Clock, X, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/documents")({
  component: DocumentsPage,
  head: () => ({
    meta: [
      { title: "Documents — MOAR" },
      { name: "description", content: "Upload and manage your mortgage documents." },
    ],
  }),
});

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function DocumentsPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: "/login" });
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const app = DEMO_APPLICATION;
  const pendingDocs = app.todos.filter(t => !t.completed && t.stage === 2);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Documents</h1>
          <p className="text-sm text-muted-foreground mt-1">Upload and track your mortgage documents</p>
        </motion.div>

        {/* Upload area */}
        <motion.div
          initial="hidden" animate="visible" variants={fadeUp}
          className={`rounded-xl border-2 border-dashed p-8 md:p-12 text-center transition-colors ${
            dragActive ? "border-sage bg-sage/5" : "border-border bg-warm/30"
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
        >
          <Upload className={`w-8 h-8 mx-auto mb-3 ${dragActive ? "text-sage" : "text-muted-foreground"}`} />
          <p className="text-sm font-medium text-foreground">Drop files here or click to browse</p>
          <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB each</p>
          <Button variant="outline" size="sm" className="mt-4">Browse files</Button>
        </motion.div>

        {/* Required docs checklist */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h2 className="text-sm font-medium text-foreground mb-3">Required Documents</h2>
          <div className="space-y-2">
            {pendingDocs.map((doc) => (
              <div key={doc.id} className="flex items-start gap-3 py-3 px-4 rounded-xl border border-border bg-surface-elevated shadow-clay">
                <div className="w-4 h-4 mt-0.5 rounded border-2 border-border shrink-0" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">{doc.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{doc.description}</div>
                  {doc.comments && doc.comments.length > 0 && (
                    <div className="mt-2 p-2 rounded-lg bg-warm text-xs text-muted-foreground flex items-start gap-1.5">
                      <MessageSquare className="w-3 h-3 mt-0.5 shrink-0 text-sage" />
                      <div>
                        <span className="font-medium text-foreground">{doc.comments[0].author}:</span> {doc.comments[0].text}
                      </div>
                    </div>
                  )}
                </div>
                {doc.dueDate && (
                  <div className="text-[10px] text-muted-foreground flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" /> {doc.dueDate.slice(5)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Uploaded docs */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h2 className="text-sm font-medium text-foreground mb-3">Uploaded Documents</h2>
          <div className="space-y-2">
            {app.documents.map((doc) => (
              <div key={doc.id} className="flex items-center gap-3 py-3 px-4 rounded-xl border border-border bg-surface-elevated shadow-clay">
                <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{doc.name}</div>
                  <div className="text-[10px] text-muted-foreground">{doc.type} -- {doc.size}</div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  doc.status === "approved" ? "bg-sage/20 text-sage" :
                  doc.status === "pending" ? "bg-warm text-muted-foreground" :
                  doc.status === "rejected" ? "bg-destructive/10 text-destructive" :
                  "bg-navy/10 text-navy"
                }`}>
                  {doc.status === "approved" && <CheckCircle2 className="w-3 h-3 inline mr-0.5" />}
                  {doc.status === "rejected" && <X className="w-3 h-3 inline mr-0.5" />}
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
