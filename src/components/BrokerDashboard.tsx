import { motion, AnimatePresence } from "framer-motion";
import {
  BROKER_CLIENTS, STAGE_LABELS, UNSPLASH_IMAGES, DEMO_STAKEHOLDERS,
  DEMO_LAWYER_TASKS, STAKEHOLDER_COLORS
} from "@/lib/demo-data";
import type { ClientApplication, Stakeholder, LawyerTask } from "@/lib/demo-data";
import {
  Users, TrendingUp, DollarSign, Clock, FileText, MessageSquare, Plus,
  ChevronRight, Send, X, Shield, Phone, Mail, Scale, Eye, Building2,
  CheckCircle2, AlertTriangle, ArrowRight, Search, Filter,
  UserPlus, Settings, BarChart3, Briefcase, Download, Calendar,
  MapPin, Edit, Trash2, Bell, ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useState, useCallback } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className={`bg-surface-elevated rounded-2xl shadow-clay-lg border border-border w-full ${wide ? "max-w-2xl" : "max-w-lg"} max-h-[85vh] overflow-y-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="p-5">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const ROLE_ICONS: Record<string, React.ReactNode> = {
  broker: <Building2 className="w-3 h-3" />,
  client: <Users className="w-3 h-3" />,
  lawyer: <Scale className="w-3 h-3" />,
  appraiser: <Eye className="w-3 h-3" />,
  lender: <DollarSign className="w-3 h-3" />,
  insurer: <Shield className="w-3 h-3" />,
};

export function BrokerDashboard() {
  const [clients, setClients] = useState<ClientApplication[]>(BROKER_CLIENTS);
  const totalVolume = clients.reduce((sum, c) => sum + c.mortgageAmount, 0);
  const activeCount = clients.filter(c => c.currentStage < 6).length;
  const closedCount = clients.filter(c => c.currentStage === 6).length;

  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [addClientModal, setAddClientModal] = useState(false);
  const [taskModal, setTaskModal] = useState<string | null>(null);
  const [notifyModal, setNotifyModal] = useState<string | null>(null);
  const [lawyerModal, setLawyerModal] = useState(false);
  const [stakeholderModal, setStakeholderModal] = useState(false);
  const [docRequestModal, setDocRequestModal] = useState<string | null>(null);
  const [settingsModal, setSettingsModal] = useState(false);
  const [analyticsExpanded, setAnalyticsExpanded] = useState(false);

  // New client form
  const [newClient, setNewClient] = useState({ name: "", email: "", phone: "", address: "", amount: "" });
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskPriority, setTaskPriority] = useState<"high" | "medium" | "low">("medium");
  const [notifyMessage, setNotifyMessage] = useState("");
  const [docType, setDocType] = useState("");
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const filteredClients = clients.filter(c =>
    c.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.propertyAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showFeedback = (msg: string) => {
    setActionFeedback(msg);
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const handleAddClient = () => {
    if (!newClient.name || !newClient.email) return;
    const id = `APP-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const newApp: ClientApplication = {
      id,
      clientName: newClient.name,
      email: newClient.email,
      phone: newClient.phone || "(000) 000-0000",
      propertyAddress: newClient.address || "TBD",
      mortgageAmount: Number(newClient.amount) || 0,
      currentStage: 1,
      stages: STAGE_LABELS.map((name, i) => ({
        id: i + 1, name, description: "", status: i === 0 ? "active" as const : "upcoming" as const,
      })),
      todos: [],
      documents: [],
      lastUpdated: new Date().toISOString().slice(0, 10),
      assignedBroker: "Tyler Hibbs",
      stakeholders: DEMO_STAKEHOLDERS.map(s => ({ ...s, id: s.id + "-" + id })),
      notes: [{ author: "Tyler Hibbs", text: "New client added to pipeline.", date: new Date().toISOString().slice(0, 10), internal: true }],
    };
    setClients(prev => [newApp, ...prev]);
    setNewClient({ name: "", email: "", phone: "", address: "", amount: "" });
    setAddClientModal(false);
    showFeedback(`Client "${newClient.name}" added successfully`);
  };

  const handleAddNote = (clientId: string) => {
    if (!noteText.trim()) return;
    setClients(prev => prev.map(c => c.id === clientId ? {
      ...c,
      notes: [...(c.notes || []), { author: "Tyler Hibbs", text: noteText, date: new Date().toISOString().slice(0, 10), internal: true }],
    } : c));
    setNoteText("");
    showFeedback("Note added");
  };

  const handleAssignTask = (clientId: string) => {
    if (!taskTitle.trim()) return;
    setClients(prev => prev.map(c => c.id === clientId ? {
      ...c,
      todos: [...c.todos, {
        id: `t-${Date.now()}`, title: taskTitle, description: taskDesc, completed: false, stage: c.currentStage, priority: taskPriority, dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      }],
    } : c));
    setTaskTitle(""); setTaskDesc(""); setTaskModal(null);
    showFeedback("Task assigned to client");
  };

  const handleSendNotification = (clientId: string) => {
    if (!notifyMessage.trim()) return;
    const client = clients.find(c => c.id === clientId);
    setNotifyModal(null); setNotifyMessage("");
    showFeedback(`Notification sent to ${client?.clientName || "client"}`);
  };

  const handleRequestDoc = (clientId: string) => {
    if (!docType.trim()) return;
    setClients(prev => prev.map(c => c.id === clientId ? {
      ...c,
      todos: [...c.todos, {
        id: `t-doc-${Date.now()}`, title: `Upload: ${docType}`, description: `Please upload your ${docType} at your earliest convenience.`, completed: false, stage: c.currentStage, priority: "high" as const,
        dueDate: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
      }],
    } : c));
    setDocType(""); setDocRequestModal(null);
    showFeedback("Document request sent to client");
  };

  const handleAdvanceStage = (clientId: string) => {
    setClients(prev => prev.map(c => {
      if (c.id !== clientId || c.currentStage >= 6) return c;
      const newStage = c.currentStage + 1;
      return {
        ...c,
        currentStage: newStage,
        stages: c.stages.map((s, i) => ({
          ...s,
          status: i < newStage - 1 ? "completed" as const : i === newStage - 1 ? "active" as const : "upcoming" as const,
          completedDate: i < newStage - 1 ? new Date().toISOString().slice(0, 10) : undefined,
        })),
        notes: [...(c.notes || []), { author: "System", text: `Application advanced to ${STAGE_LABELS[newStage - 1]}.`, date: new Date().toISOString().slice(0, 10), internal: false }],
      };
    }));
    showFeedback("Application advanced to next stage");
  };

  const handleDeleteClient = (clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
    setSelectedClient(null);
    showFeedback("Client removed from pipeline");
  };

  return (
    <div className="space-y-6">
      {/* Feedback toast */}
      <AnimatePresence>
        {actionFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-5 z-50 bg-sage text-success-foreground text-sm font-medium px-4 py-2.5 rounded-xl shadow-clay-lg flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" /> {actionFeedback}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with hero image */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative rounded-2xl overflow-hidden shadow-clay-lg">
        <img src={UNSPLASH_IMAGES.office} alt="Office" className="w-full h-36 md:h-44 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-primary-foreground tracking-tight">Broker Dashboard</h1>
            <p className="text-sm text-primary-foreground/80 mt-0.5">{activeCount} active applications in your pipeline</p>
          </div>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button variant="hero" size="sm" className="gap-1.5 bg-sage hover:bg-sage/90 shadow-glow-sage" onClick={() => setAddClientModal(true)}>
                <UserPlus className="w-3.5 h-3.5" /> New Client
              </Button>
            </motion.div>
            <Button variant="heroOutline" size="sm" className="gap-1.5 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" onClick={() => setSettingsModal(true)}>
              <Settings className="w-3.5 h-3.5" /> Settings
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Users, label: "Active", value: activeCount.toString(), color: "text-sky", bg: "card-gradient-sky" },
          { icon: CheckCircle2, label: "Closed", value: closedCount.toString(), color: "text-sage", bg: "card-gradient-sage" },
          { icon: DollarSign, label: "Volume", value: `$${(totalVolume / 1000000).toFixed(1)}M`, color: "text-navy", bg: "card-gradient-navy" },
          { icon: TrendingUp, label: "Avg. days", value: "22", color: "text-lavender", bg: "card-gradient-lavender" },
          { icon: AlertTriangle, label: "Urgent", value: String(clients.filter(c => c.currentStage <= 2).length), color: "text-coral", bg: "card-gradient-coral" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            whileHover={{ y: -3 }}
            className={`rounded-xl border border-border ${stat.bg} shadow-clay p-4 group`}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-[10px] text-muted-foreground font-medium">{stat.label}</span>
            </div>
            <div className="text-xl font-bold text-foreground">{stat.value}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick admin actions */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-2 md:grid-cols-6 gap-2">
        {[
          { icon: UserPlus, label: "Add Client", color: "text-sage", onClick: () => setAddClientModal(true) },
          { icon: Scale, label: "Lawyer Hub", color: "text-lavender", onClick: () => setLawyerModal(true) },
          { icon: Users, label: "Stakeholders", color: "text-sky", onClick: () => setStakeholderModal(true) },
          { icon: BarChart3, label: "Analytics", color: "text-navy", onClick: () => setAnalyticsExpanded(!analyticsExpanded) },
          { icon: Download, label: "Export CSV", color: "text-amber", onClick: () => showFeedback("Pipeline exported to CSV") },
          { icon: Calendar, label: "Schedule", color: "text-coral", onClick: () => showFeedback("Calendar view coming in Phase 2") },
        ].map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={action.onClick}
            className="rounded-xl border border-border bg-surface-elevated shadow-clay p-3 text-center hover:shadow-clay-hover transition-all"
          >
            <action.icon className={`w-4 h-4 ${action.color} mx-auto mb-1`} />
            <div className="text-[10px] font-medium text-foreground">{action.label}</div>
          </motion.button>
        ))}
      </motion.div>

      {/* Analytics panel */}
      <AnimatePresence>
        {analyticsExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-navy" /> Pipeline Analytics
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-xl card-gradient-navy p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-2">Stage Distribution</div>
                  {STAGE_LABELS.map((label, i) => {
                    const count = clients.filter(c => c.currentStage === i + 1).length;
                    const pct = clients.length ? (count / clients.length) * 100 : 0;
                    return (
                      <div key={label} className="flex items-center gap-2 mb-1.5">
                        <span className="text-[9px] text-muted-foreground w-20 truncate">{label}</span>
                        <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-navy rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-foreground w-5 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="rounded-xl card-gradient-sage p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-2">Monthly Performance</div>
                  <div className="text-2xl font-bold text-foreground">$2.5M</div>
                  <div className="text-xs text-sage font-medium mt-1">+18% from last month</div>
                  <div className="mt-3 flex items-end gap-1 h-16">
                    {[35, 45, 30, 55, 70, 65, 85].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 bg-sage/30 rounded-t"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl card-gradient-coral p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-2">Action Items</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-coral" />
                      <span className="text-foreground">3 documents pending review</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-amber" />
                      <span className="text-foreground">2 clients need follow-up</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-sky" />
                      <span className="text-foreground">1 closing this week</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-sage" />
                      <span className="text-foreground">5 applications on track</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search bar */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-input bg-surface-elevated pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sky/20 shadow-clay"
            placeholder="Search clients, applications, addresses..."
          />
        </div>
      </motion.div>

      {/* Pipeline table */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Pipeline ({filteredClients.length})</h2>
          <Link to="/pipeline">
            <Button variant="ghost" size="sm" className="text-xs text-sky">Kanban view <ArrowRight className="w-3 h-3 ml-1" /></Button>
          </Link>
        </div>
        <div className="rounded-2xl border border-border bg-surface-elevated shadow-clay overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-warm/50">
                  <th className="text-left text-[10px] font-semibold text-muted-foreground px-4 py-3 uppercase tracking-wider">Client</th>
                  <th className="text-left text-[10px] font-semibold text-muted-foreground px-4 py-3 hidden md:table-cell uppercase tracking-wider">Property</th>
                  <th className="text-left text-[10px] font-semibold text-muted-foreground px-4 py-3 uppercase tracking-wider">Amount</th>
                  <th className="text-left text-[10px] font-semibold text-muted-foreground px-4 py-3 uppercase tracking-wider">Stage</th>
                  <th className="text-left text-[10px] font-semibold text-muted-foreground px-4 py-3 hidden md:table-cell uppercase tracking-wider">Updated</th>
                  <th className="text-right text-[10px] font-semibold text-muted-foreground px-4 py-3 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client, i) => (
                  <motion.tr
                    key={client.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.03 }}
                    className="border-b border-border/50 last:border-0 hover:bg-warm/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedClient(selectedClient === client.id ? null : client.id)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-[10px] font-medium shrink-0 shadow-clay">
                          {client.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">{client.clientName}</div>
                          <div className="text-[10px] text-muted-foreground">{client.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="text-xs text-muted-foreground max-w-[200px] truncate flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" />{client.propertyAddress}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-bold text-foreground">${(client.mortgageAmount / 1000).toFixed(0)}K</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${
                        client.currentStage <= 2 ? "bg-amber/15 text-amber" :
                        client.currentStage <= 4 ? "bg-sky/15 text-sky" :
                        client.currentStage === 5 ? "bg-sage/15 text-sage" : "bg-sage text-success-foreground"
                      }`}>
                        {STAGE_LABELS[client.currentStage - 1]}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="text-xs text-muted-foreground">{client.lastUpdated}</div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="w-7 h-7" title="Assign task"
                          onClick={(e) => { e.stopPropagation(); setTaskModal(client.id); }}>
                          <Plus className="w-3.5 h-3.5 text-sage" />
                        </Button>
                        <Button variant="ghost" size="icon" className="w-7 h-7" title="Request document"
                          onClick={(e) => { e.stopPropagation(); setDocRequestModal(client.id); }}>
                          <FileText className="w-3.5 h-3.5 text-sky" />
                        </Button>
                        <Button variant="ghost" size="icon" className="w-7 h-7" title="Send notification"
                          onClick={(e) => { e.stopPropagation(); setNotifyModal(client.id); }}>
                          <Bell className="w-3.5 h-3.5 text-amber" />
                        </Button>
                        <Button variant="ghost" size="icon" className="w-7 h-7" title="Advance stage"
                          onClick={(e) => { e.stopPropagation(); handleAdvanceStage(client.id); }}>
                          <ArrowRight className="w-3.5 h-3.5 text-navy" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Expandable client detail */}
      <AnimatePresence>
        {selectedClient && (() => {
          const client = clients.find(c => c.id === selectedClient);
          if (!client) return null;
          return (
            <motion.div
              key={selectedClient}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl border border-border bg-surface-elevated shadow-clay-lg p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-sm font-medium shadow-glow-navy">
                      {client.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{client.clientName}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-2">
                        <span>{client.email}</span>
                        <span className="text-border">|</span>
                        <span>{client.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-xs gap-1 text-coral hover:text-coral" onClick={() => handleDeleteClient(client.id)}>
                      <Trash2 className="w-3 h-3" /> Remove
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => setSelectedClient(null)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Client info bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="rounded-xl card-gradient-sky p-3 border border-border">
                    <div className="text-[10px] text-muted-foreground">Property</div>
                    <div className="text-xs font-medium text-foreground mt-0.5 truncate">{client.propertyAddress}</div>
                  </div>
                  <div className="rounded-xl card-gradient-sage p-3 border border-border">
                    <div className="text-[10px] text-muted-foreground">Amount</div>
                    <div className="text-xs font-bold text-foreground mt-0.5">${(client.mortgageAmount / 1000).toFixed(0)}K</div>
                  </div>
                  <div className="rounded-xl card-gradient-lavender p-3 border border-border">
                    <div className="text-[10px] text-muted-foreground">Stage</div>
                    <div className="text-xs font-medium text-foreground mt-0.5">{STAGE_LABELS[client.currentStage - 1]}</div>
                  </div>
                  <div className="rounded-xl card-gradient-amber p-3 border border-border">
                    <div className="text-[10px] text-muted-foreground">Tasks</div>
                    <div className="text-xs font-medium text-foreground mt-0.5">{client.todos.filter(t => !t.completed).length} pending</div>
                  </div>
                </div>

                {/* Stage progress */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5,6].map((n) => (
                    <div key={n} className="flex-1">
                      <div className={`h-2.5 rounded-full ${n <= client.currentStage ? "bg-navy" : "bg-border"}`} />
                      <div className="text-[8px] text-muted-foreground text-center mt-1">{STAGE_LABELS[n-1]}</div>
                    </div>
                  ))}
                </div>

                {/* Admin actions */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Button variant="outline" size="sm" className="text-xs gap-1" onClick={() => setTaskModal(client.id)}>
                    <Plus className="w-3 h-3" /> Assign Task
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs gap-1" onClick={() => setDocRequestModal(client.id)}>
                    <FileText className="w-3 h-3" /> Request Doc
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs gap-1" onClick={() => setNotifyModal(client.id)}>
                    <Bell className="w-3 h-3" /> Notify
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs gap-1 text-sage" onClick={() => handleAdvanceStage(client.id)}>
                    <ArrowRight className="w-3 h-3" /> Advance Stage
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs gap-1 text-lavender" onClick={() => setLawyerModal(true)}>
                    <Scale className="w-3 h-3" /> Lawyer
                  </Button>
                </div>

                {/* Pending tasks for this client */}
                {client.todos.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-foreground mb-2">Client Tasks</div>
                    <div className="space-y-1.5">
                      {client.todos.map(t => (
                        <div key={t.id} className={`flex items-center gap-2 text-xs p-2 rounded-lg border ${t.completed ? "bg-sage/5 border-sage/20 opacity-60" : "bg-warm/50 border-border"}`}>
                          <div className={`w-4 h-4 rounded-md flex items-center justify-center ${t.completed ? "bg-sage" : "border border-border"}`}>
                            {t.completed && <CheckCircle2 className="w-3 h-3 text-success-foreground" />}
                          </div>
                          <span className={`flex-1 ${t.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                            t.priority === "high" ? "bg-coral/15 text-coral" :
                            t.priority === "medium" ? "bg-sky/15 text-sky" : "bg-warm text-muted-foreground"
                          }`}>{t.priority}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Internal notes */}
                <div className="mb-4">
                  <div className="text-xs font-semibold text-foreground mb-2">Internal Notes</div>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {client.notes?.filter(n => n.internal).map((note, i) => (
                      <div key={i} className="text-xs text-muted-foreground bg-warm rounded-xl p-3 border border-border/50">
                        <span className="font-medium text-foreground">{note.author}:</span> {note.text}
                        <div className="text-[9px] mt-1 opacity-60">{note.date}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add note */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-navy/20"
                    placeholder="Add internal note..."
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote(client.id)}
                  />
                  <Button variant="hero" size="sm" onClick={() => handleAddNote(client.id)}>
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Recent Internal Notes */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <h2 className="text-sm font-semibold text-foreground mb-3">Recent Internal Notes</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {clients.slice(0, 4).map((client) => {
            const note = client.notes?.find(n => n.internal);
            if (!note) return null;
            return (
              <motion.div
                key={client.id}
                whileHover={{ x: 3 }}
                className="rounded-xl border border-border bg-surface-elevated shadow-clay p-4 flex items-start gap-3 cursor-pointer hover:shadow-clay-hover transition-all"
                onClick={() => setSelectedClient(client.id)}
              >
                <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-[10px] font-medium shrink-0 shadow-clay">
                  {client.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-foreground">{client.clientName}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{note.text}</div>
                  <div className="text-[9px] text-muted-foreground/60 mt-1">{note.date}</div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Compliance footer */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap gap-1.5 pt-2">
        {["PIPEDA", "OSFI", "FCAC", "AES-256", "Audit Logging", "SOC 2 Ready"].map((b) => (
          <span key={b} className="text-[9px] font-medium px-2.5 py-1 rounded-full bg-warm border border-border text-muted-foreground flex items-center gap-1">
            <Shield className="w-2.5 h-2.5" /> {b}
          </span>
        ))}
      </motion.div>

      {/* === MODALS === */}

      {/* Add Client Modal */}
      <Modal open={addClientModal} onClose={() => setAddClientModal(false)} title="Add New Client">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Full Name *</label>
            <input type="text" value={newClient.name} onChange={(e) => setNewClient(p => ({ ...p, name: e.target.value }))}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
              placeholder="e.g. John & Jane Smith" />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Email *</label>
            <input type="email" value={newClient.email} onChange={(e) => setNewClient(p => ({ ...p, email: e.target.value }))}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
              placeholder="email@example.com" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-foreground mb-1 block">Phone</label>
              <input type="tel" value={newClient.phone} onChange={(e) => setNewClient(p => ({ ...p, phone: e.target.value }))}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
                placeholder="(905) 555-0000" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1 block">Mortgage Amount</label>
              <input type="number" value={newClient.amount} onChange={(e) => setNewClient(p => ({ ...p, amount: e.target.value }))}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
                placeholder="485000" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Property Address</label>
            <input type="text" value={newClient.address} onChange={(e) => setNewClient(p => ({ ...p, address: e.target.value }))}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
              placeholder="123 Main Street, Niagara Falls, ON" />
          </div>
          <Button variant="hero" className="w-full mt-2 gap-1.5" onClick={handleAddClient}>
            <UserPlus className="w-4 h-4" /> Add Client to Pipeline
          </Button>
        </div>
      </Modal>

      {/* Assign Task Modal */}
      <Modal open={!!taskModal} onClose={() => { setTaskModal(null); setTaskTitle(""); setTaskDesc(""); }} title="Assign Task to Client">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Task Title *</label>
            <input type="text" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20"
              placeholder="e.g. Upload bank statements" />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Description</label>
            <textarea value={taskDesc} onChange={(e) => setTaskDesc(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 min-h-[80px] resize-none"
              placeholder="Describe what the client needs to do..." />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Priority</label>
            <div className="flex gap-2">
              {(["high", "medium", "low"] as const).map(p => (
                <button key={p} onClick={() => setTaskPriority(p)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all capitalize ${
                    taskPriority === p
                      ? p === "high" ? "bg-coral text-primary-foreground" : p === "medium" ? "bg-sky text-primary-foreground" : "bg-muted text-foreground"
                      : "bg-warm text-muted-foreground hover:text-foreground"
                  }`}>{p}</button>
              ))}
            </div>
          </div>
          <Button variant="hero" className="w-full mt-2 gap-1.5" onClick={() => taskModal && handleAssignTask(taskModal)}>
            <Plus className="w-4 h-4" /> Assign Task
          </Button>
        </div>
      </Modal>

      {/* Send Notification Modal */}
      <Modal open={!!notifyModal} onClose={() => { setNotifyModal(null); setNotifyMessage(""); }} title="Send Notification">
        <div className="space-y-3">
          <div className="text-xs text-muted-foreground">This will send an in-app and email notification to the client.</div>
          <textarea value={notifyMessage} onChange={(e) => setNotifyMessage(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber/20 min-h-[100px] resize-none"
            placeholder="Write your notification message..." />
          <Button variant="hero" className="w-full gap-1.5" onClick={() => notifyModal && handleSendNotification(notifyModal)}>
            <Send className="w-4 h-4" /> Send Notification
          </Button>
        </div>
      </Modal>

      {/* Request Document Modal */}
      <Modal open={!!docRequestModal} onClose={() => { setDocRequestModal(null); setDocType(""); }} title="Request Document">
        <div className="space-y-3">
          <div className="text-xs text-muted-foreground">Request a specific document from the client. They will receive a notification with instructions.</div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Document Type</label>
            <input type="text" value={docType} onChange={(e) => setDocType(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sky/20"
              placeholder="e.g. Bank Statements, T4, Employment Letter" />
          </div>
          <div className="flex flex-wrap gap-2">
            {["T4 Tax Slip", "Notice of Assessment", "Bank Statements", "Employment Letter", "Purchase Agreement", "Photo ID", "Void Cheque"].map(d => (
              <button key={d} onClick={() => setDocType(d)}
                className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-warm border border-border text-muted-foreground hover:text-foreground hover:border-sky/30 transition-all">
                {d}
              </button>
            ))}
          </div>
          <Button variant="hero" className="w-full gap-1.5" onClick={() => docRequestModal && handleRequestDoc(docRequestModal)}>
            <FileText className="w-4 h-4" /> Request Document
          </Button>
        </div>
      </Modal>

      {/* Lawyer Hub Modal */}
      <Modal open={lawyerModal} onClose={() => setLawyerModal(false)} title="Lawyer Coordination Hub" wide>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl card-gradient-lavender border border-border">
            <div className="w-10 h-10 rounded-full bg-lavender flex items-center justify-center text-primary-foreground text-xs font-medium shadow-clay">JW</div>
            <div className="flex-1">
              <div className="text-sm font-medium text-foreground">Jennifer Walsh</div>
              <div className="text-xs text-muted-foreground">Walsh & Associates — Real Estate Law</div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="w-8 h-8"><Phone className="w-3.5 h-3.5 text-sage" /></Button>
              <Button variant="ghost" size="icon" className="w-8 h-8"><Mail className="w-3.5 h-3.5 text-sky" /></Button>
            </div>
          </div>
          <div className="text-xs font-semibold text-foreground">Legal Tasks</div>
          <div className="space-y-2">
            {DEMO_LAWYER_TASKS.map(task => (
              <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl border border-border bg-warm/30">
                <div className={`w-5 h-5 rounded-md mt-0.5 shrink-0 flex items-center justify-center ${
                  task.status === "completed" ? "bg-sage" :
                  task.status === "in-progress" ? "bg-sky" :
                  task.status === "blocked" ? "bg-coral" : "bg-border"
                }`}>
                  {task.status === "completed" && <CheckCircle2 className="w-3 h-3 text-success-foreground" />}
                  {task.status === "in-progress" && <Clock className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-foreground">{task.title}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{task.description}</div>
                  <div className="text-[9px] text-muted-foreground mt-1">Due: {task.dueDate}</div>
                </div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                  task.status === "completed" ? "bg-sage/15 text-sage" :
                  task.status === "in-progress" ? "bg-sky/15 text-sky" :
                  task.status === "blocked" ? "bg-coral/15 text-coral" : "bg-warm text-muted-foreground"
                }`}>{task.status}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-muted-foreground bg-warm rounded-xl p-3 border border-border">
            The Lawyer Hub eliminates the back-and-forth between you, your client, and the lawyer. All closing tasks, title searches, and document preparation are tracked in one place. No more being the bridge.
          </div>
        </div>
      </Modal>

      {/* Stakeholder Modal */}
      <Modal open={stakeholderModal} onClose={() => setStakeholderModal(false)} title="All Stakeholders" wide>
        <p className="text-xs text-muted-foreground mb-4">Everyone involved across all your active applications.</p>
        <div className="space-y-3">
          {DEMO_STAKEHOLDERS.map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:shadow-clay transition-all">
              <div className={`w-10 h-10 rounded-full ${STAKEHOLDER_COLORS[s.role]} flex items-center justify-center text-xs font-medium shadow-clay`}>
                {s.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{s.name}</div>
                <div className="text-[10px] text-muted-foreground capitalize flex items-center gap-1">{ROLE_ICONS[s.role]} {s.role}</div>
                {s.firm && <div className="text-[10px] text-muted-foreground">{s.firm}</div>}
              </div>
              <div className="flex gap-1.5">
                <Button variant="ghost" size="icon" className="w-7 h-7"><Phone className="w-3 h-3 text-sage" /></Button>
                <Button variant="ghost" size="icon" className="w-7 h-7"><Mail className="w-3 h-3 text-sky" /></Button>
              </div>
              <div className={`w-2.5 h-2.5 rounded-full ${s.status === "active" ? "bg-sage" : s.status === "completed" ? "bg-navy" : "bg-amber"}`} />
            </div>
          ))}
        </div>
      </Modal>

      {/* Settings Modal */}
      <Modal open={settingsModal} onClose={() => setSettingsModal(false)} title="Dashboard Settings">
        <div className="space-y-4">
          <div className="text-xs text-muted-foreground">Configure your broker dashboard preferences.</div>
          {[
            { label: "Email notifications for new documents", checked: true },
            { label: "Auto-advance stages when conditions met", checked: false },
            { label: "Daily pipeline summary email", checked: true },
            { label: "Client activity alerts", checked: true },
            { label: "Lawyer task updates", checked: true },
          ].map((setting, i) => (
            <label key={i} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-warm/30 transition-colors cursor-pointer">
              <input type="checkbox" defaultChecked={setting.checked} className="w-4 h-4 rounded accent-navy" />
              <span className="text-sm text-foreground">{setting.label}</span>
            </label>
          ))}
          <Button variant="hero" className="w-full" onClick={() => { setSettingsModal(false); showFeedback("Settings saved"); }}>
            Save Settings
          </Button>
        </div>
      </Modal>
    </div>
  );
}
