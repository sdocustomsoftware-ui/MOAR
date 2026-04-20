import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, Circle, FileText, Clock, ArrowRight, MessageSquare,
  Shield, Upload, Bell, X, Send, Phone, Mail, MapPin, DollarSign,
  Users, Scale, Eye, Download, Plus, ChevronDown, ChevronUp, Building2, Briefcase,
  Calculator, TrendingUp, Calendar, Home, PiggyBank, Star, BarChart3, Percent
} from "lucide-react";
import { DEMO_APPLICATION, CLIENT_NOTIFICATIONS, UNSPLASH_IMAGES, STAKEHOLDER_COLORS } from "@/lib/demo-data";
import type { Stakeholder, TodoItem as TodoItemType } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useState, useRef, useCallback } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

function ProgressRing({ progress, size = 90 }: { progress: number; size?: number }) {
  const strokeWidth = 6;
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
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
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
          className="bg-surface-elevated rounded-2xl shadow-clay-lg border border-border w-full max-w-lg max-h-[85vh] overflow-y-auto"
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

/* Mortgage Calculator Component */
function MortgageCalculator() {
  const [principal, setPrincipal] = useState(485000);
  const [rate, setRate] = useState(5.24);
  const [amortization, setAmortization] = useState(25);
  
  const monthlyRate = rate / 100 / 12;
  const numPayments = amortization * 12;
  const monthlyPayment = monthlyRate > 0
    ? (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
    : principal / numPayments;
  const totalPaid = monthlyPayment * numPayments;
  const totalInterest = totalPaid - principal;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-muted-foreground font-medium">Mortgage Amount</span>
          <span className="font-bold text-foreground">${principal.toLocaleString()}</span>
        </div>
        <input type="range" min={100000} max={2000000} step={5000} value={principal}
          onChange={(e) => setPrincipal(Number(e.target.value))}
          className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer accent-navy" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-muted-foreground font-medium">Interest Rate</span>
            <span className="font-bold text-foreground">{rate}%</span>
          </div>
          <input type="range" min={1} max={10} step={0.01} value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer accent-sage" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-muted-foreground font-medium">Amortization</span>
            <span className="font-bold text-foreground">{amortization} yrs</span>
          </div>
          <input type="range" min={5} max={30} step={5} value={amortization}
            onChange={(e) => setAmortization(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer accent-sky" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 pt-2">
        <div className="rounded-xl card-gradient-sage p-3 text-center border border-border">
          <div className="text-lg font-bold text-foreground">${Math.round(monthlyPayment).toLocaleString()}</div>
          <div className="text-[10px] text-muted-foreground font-medium">Monthly</div>
        </div>
        <div className="rounded-xl card-gradient-sky p-3 text-center border border-border">
          <div className="text-lg font-bold text-foreground">${Math.round(totalInterest).toLocaleString()}</div>
          <div className="text-[10px] text-muted-foreground font-medium">Total Interest</div>
        </div>
        <div className="rounded-xl card-gradient-navy p-3 text-center border border-border">
          <div className="text-lg font-bold text-foreground">${Math.round(totalPaid).toLocaleString()}</div>
          <div className="text-[10px] text-muted-foreground font-medium">Total Cost</div>
        </div>
      </div>
      {/* Visual breakdown bar */}
      <div className="flex rounded-full h-3 overflow-hidden">
        <div className="bg-navy" style={{ width: `${(principal / totalPaid) * 100}%` }} />
        <div className="bg-coral" style={{ width: `${(totalInterest / totalPaid) * 100}%` }} />
      </div>
      <div className="flex gap-4 text-[10px]">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-navy" /> Principal ({((principal / totalPaid) * 100).toFixed(0)}%)</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-coral" /> Interest ({((totalInterest / totalPaid) * 100).toFixed(0)}%)</span>
      </div>
    </div>
  );
}

export function ClientDashboard() {
  const app = DEMO_APPLICATION;
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [uploadModal, setUploadModal] = useState(false);
  const [messageModal, setMessageModal] = useState(false);
  const [stakeholderModal, setStakeholderModal] = useState(false);
  const [commentModal, setCommentModal] = useState<string | null>(null);
  const [calcModal, setCalcModal] = useState(false);
  const [notifExpanded, setNotifExpanded] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [commentText, setCommentText] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [messageSent, setMessageSent] = useState(false);
  const [commentAdded, setCommentAdded] = useState<Record<string, string[]>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pendingTodos = app.todos.filter(t => !t.completed);
  const completedTodos = app.todos.filter(t => t.completed);
  const notifications = CLIENT_NOTIFICATIONS;
  const unreadCount = notifications.filter(n => !n.read).length;
  const progress = Math.round(((app.currentStage - 1) / 6) * 100 + (completedTodos.length / app.todos.length) * (100 / 6));

  const toggleComplete = (id: string) => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const names = Array.from(files).map(f => f.name);
      setUploadedFiles(prev => [...prev, ...names]);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files) {
      const names = Array.from(files).map(f => f.name);
      setUploadedFiles(prev => [...prev, ...names]);
    }
  }, []);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setMessageSent(true);
    setMessageText("");
    setTimeout(() => setMessageSent(false), 3000);
  };

  const handleAddComment = (todoId: string) => {
    if (!commentText.trim()) return;
    setCommentAdded(prev => ({
      ...prev,
      [todoId]: [...(prev[todoId] || []), commentText],
    }));
    setCommentText("");
  };

  // Payment schedule data
  const paymentSchedule = [
    { date: "May 1, 2026", amount: "$2,847", principal: "$1,234", interest: "$1,613", balance: "$483,766" },
    { date: "Jun 1, 2026", amount: "$2,847", principal: "$1,239", interest: "$1,608", balance: "$482,527" },
    { date: "Jul 1, 2026", amount: "$2,847", principal: "$1,244", interest: "$1,603", balance: "$481,283" },
    { date: "Aug 1, 2026", amount: "$2,847", principal: "$1,249", interest: "$1,598", balance: "$480,034" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome header with property image */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative rounded-2xl overflow-hidden shadow-clay-lg">
        <img src={UNSPLASH_IMAGES.house1} alt="Your property" className="w-full h-40 md:h-52 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
          <h1 className="text-xl md:text-2xl font-bold text-primary-foreground tracking-tight">Welcome back, {app.clientName.split(" ")[0]}.</h1>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="w-3.5 h-3.5 text-primary-foreground/80" />
            <p className="text-sm text-primary-foreground/80">{app.propertyAddress}</p>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm">{app.id}</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-sage/30 text-primary-foreground backdrop-blur-sm font-medium">${(app.mortgageAmount / 1000).toFixed(0)}K</span>
          </div>
        </div>
      </motion.div>

      {/* Progress with ring */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border card-gradient-sage shadow-clay p-5 md:p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sage/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Application Progress</h2>
            <Link to="/status">
              <Button variant="ghost" size="sm" className="text-xs gap-1 text-sage hover:text-sage">View timeline <ArrowRight className="w-3 h-3" /></Button>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <div className="shrink-0 relative">
              <ProgressRing progress={progress} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{progress}%</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                {app.stages.map((stage) => (
                  <div key={stage.id} className="flex-1">
                    <motion.div
                      className={`h-2.5 rounded-full ${
                        stage.status === "completed" ? "bg-navy" :
                        stage.status === "active" ? "bg-sage" : "bg-border"
                      }`}
                      initial={{ scaleX: 0, originX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.2 + stage.id * 0.08, duration: 0.4 }}
                    />
                    <div className="text-[9px] md:text-[10px] text-muted-foreground mt-1.5 text-center truncate px-0.5">
                      {stage.name}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-6 h-6 rounded-full bg-sage/20 flex items-center justify-center"
                >
                  <Circle className="w-3 h-3 text-sage" />
                </motion.div>
                <span className="text-foreground font-medium">Stage {app.currentStage}:</span>
                <span className="text-muted-foreground text-xs md:text-sm">{app.stages[app.currentStage - 1].description}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick action buttons — expanded */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Upload, label: "Upload Document", color: "card-gradient-sky", iconColor: "text-sky", onClick: () => setUploadModal(true) },
          { icon: MessageSquare, label: "Message Broker", color: "card-gradient-sage", iconColor: "text-sage", onClick: () => setMessageModal(true) },
          { icon: Users, label: "View Team", color: "card-gradient-lavender", iconColor: "text-lavender", onClick: () => setStakeholderModal(true) },
          { icon: Calculator, label: "Calculator", color: "card-gradient-amber", iconColor: "text-amber", onClick: () => setCalcModal(true) },
          { icon: FileText, label: "All Documents", color: "card-gradient-coral", iconColor: "text-coral", onClick: () => {} },
        ].map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={action.onClick}
            className={`${action.color} rounded-xl border border-border shadow-clay p-4 text-left transition-all hover:shadow-clay-hover`}
          >
            <action.icon className={`w-5 h-5 ${action.iconColor} mb-2`} />
            <div className="text-xs font-semibold text-foreground">{action.label}</div>
          </motion.button>
        ))}
      </motion.div>

      {/* Financial Summary */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: DollarSign, label: "Mortgage", value: `$${(app.mortgageAmount / 1000).toFixed(0)}K`, color: "text-navy", bg: "card-gradient-navy" },
          { icon: Percent, label: "Rate", value: "5.24%", color: "text-sage", bg: "card-gradient-sage" },
          { icon: Calendar, label: "Term", value: "5 Years", color: "text-sky", bg: "card-gradient-sky" },
          { icon: PiggyBank, label: "Monthly", value: "$2,847", color: "text-amber", bg: "card-gradient-amber" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            whileHover={{ y: -3 }}
            className={`rounded-xl border border-border ${stat.bg} shadow-clay p-4`}
          >
            <div className="flex items-center gap-2 mb-1">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-[10px] text-muted-foreground font-medium">{stat.label}</span>
            </div>
            <div className="text-xl font-bold text-foreground">{stat.value}</div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Tasks — 2 cols */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="md:col-span-2 rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Your Tasks</h2>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-coral/10 text-coral">{pendingTodos.length - completedIds.size} remaining</span>
          </div>
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {pendingTodos.map((todo) => {
                const done = completedIds.has(todo.id);
                const extraComments = commentAdded[todo.id] || [];
                return (
                  <motion.div
                    key={todo.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: done ? 0.5 : 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-3 py-3 px-3 rounded-xl transition-all cursor-pointer ${done ? "bg-sage/10 border border-sage/20" : "bg-warm/60 hover:bg-warm border border-transparent hover:border-border/50"}`}
                  >
                    <motion.div
                      whileTap={{ scale: 0.8 }}
                      onClick={() => toggleComplete(todo.id)}
                      className={`w-5 h-5 mt-0.5 rounded-md shrink-0 flex items-center justify-center transition-all ${done ? "bg-sage shadow-glow-sage" : "border-2 border-border hover:border-sage"}`}
                    >
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-success-foreground" />}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium ${done ? "text-muted-foreground line-through" : "text-foreground"}`}>{todo.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{todo.description}</div>
                      {(todo.comments || extraComments.length > 0) && (
                        <div className="mt-2 space-y-1">
                          {todo.comments?.map((c, ci) => (
                            <div key={ci} className="text-[10px] text-muted-foreground bg-background rounded-lg px-2.5 py-1.5 border border-border/50">
                              <span className="font-medium text-foreground">{c.author}:</span> {c.text}
                            </div>
                          ))}
                          {extraComments.map((c, ci) => (
                            <div key={`extra-${ci}`} className="text-[10px] text-muted-foreground bg-sky/5 rounded-lg px-2.5 py-1.5 border border-sky/20">
                              <span className="font-medium text-foreground">You:</span> {c}
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); setCommentModal(todo.id); }}
                          className="text-[10px] font-medium text-sky hover:text-sky/80 flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" /> Comment
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setUploadModal(true); }}
                          className="text-[10px] font-medium text-sage hover:text-sage/80 flex items-center gap-1"
                        >
                          <Upload className="w-3 h-3" /> Upload
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {todo.dueDate && <div className="text-[10px] text-muted-foreground">{todo.dueDate.slice(5)}</div>}
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        todo.priority === "high" ? "bg-coral/15 text-coral" :
                        todo.priority === "medium" ? "bg-sky/15 text-sky" : "bg-warm text-muted-foreground"
                      }`}>{todo.priority}</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {completedTodos.length > 0 && (
              <div className="pt-3 mt-3 border-t border-border/50">
                <div className="text-xs font-medium text-sage mb-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {completedTodos.length} completed
                </div>
                {completedTodos.slice(0, 2).map((todo) => (
                  <div key={todo.id} className="flex items-center gap-3 py-2 px-3 opacity-60">
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                    <span className="text-sm text-muted-foreground line-through">{todo.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Quick upload card */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp}
            className="rounded-2xl border-2 border-dashed border-sky/30 card-gradient-sky p-5 text-center hover:border-sky/50 transition-all cursor-pointer group"
            onClick={() => setUploadModal(true)}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          >
            <motion.div whileHover={{ y: -3 }}>
              <Upload className="w-6 h-6 text-sky mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-semibold text-foreground">Quick Upload</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">Drop files or tap to browse</div>
              {uploadedFiles.length > 0 && (
                <div className="mt-3 space-y-1">
                  {uploadedFiles.slice(-3).map((f, i) => (
                    <div key={i} className="text-[10px] text-sage font-medium bg-sage/10 rounded-lg px-2 py-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {f}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Notifications */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">Updates</h2>
              <button onClick={() => setNotifExpanded(!notifExpanded)} className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-coral text-primary-foreground">{unreadCount}</span>
                )}
                {notifExpanded ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
              </button>
            </div>
            <div className="space-y-3">
              {(notifExpanded ? notifications : notifications.slice(0, 3)).map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={`flex items-start gap-2.5 p-2 rounded-lg transition-colors ${!n.read ? "bg-warm/80" : ""}`}
                >
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    n.type === "action" ? "bg-coral" :
                    n.type === "success" ? "bg-sage" :
                    n.type === "warning" ? "bg-amber" : "bg-sky"
                  }`} />
                  <div>
                    <div className="text-xs font-medium text-foreground">{n.title}</div>
                    <div className="text-[10px] text-muted-foreground">{n.message}</div>
                    <div className="text-[9px] text-muted-foreground/60 mt-0.5">{n.date}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Documents summary */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">Documents</h2>
              <Link to="/documents">
                <Button variant="ghost" size="sm" className="text-xs gap-1 text-sky"><FileText className="w-3 h-3" /> View all</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl card-gradient-navy p-3 text-center border border-border">
                <div className="text-xl font-bold text-foreground">{app.documents.length + uploadedFiles.length}</div>
                <div className="text-[10px] text-muted-foreground font-medium">Uploaded</div>
              </div>
              <div className="rounded-xl card-gradient-sage p-3 text-center border border-border">
                <div className="text-xl font-bold text-sage">{app.documents.filter(d => d.status === "approved").length}</div>
                <div className="text-[10px] text-muted-foreground font-medium">Approved</div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              {app.documents.map(doc => (
                <div key={doc.id} className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-warm/60 transition-colors text-xs">
                  <FileText className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  <span className="text-foreground truncate flex-1">{doc.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                    doc.status === "approved" ? "bg-sage/15 text-sage" :
                    doc.status === "rejected" ? "bg-coral/15 text-coral" :
                    doc.status === "pending" ? "bg-amber/15 text-amber" : "bg-sky/15 text-sky"
                  }`}>{doc.status}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Your Team */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">Your Team</h2>
              <Button variant="ghost" size="sm" className="text-xs text-lavender" onClick={() => setStakeholderModal(true)}>View all</Button>
            </div>
            <div className="space-y-2.5">
              {(app.stakeholders || []).slice(0, 3).map(s => (
                <div key={s.id} className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-full ${STAKEHOLDER_COLORS[s.role]} flex items-center justify-center text-[10px] font-medium shadow-clay`}>
                    {s.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">{s.name}</div>
                    <div className="text-[10px] text-muted-foreground capitalize flex items-center gap-1">{ROLE_ICONS[s.role]} {s.role}{s.firm ? ` — ${s.firm}` : ""}</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${s.status === "active" ? "bg-sage" : "bg-amber"}`} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Compliance badges */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap gap-1.5">
            {["PIPEDA", "AES-256", "OSFI", "FCAC"].map((b) => (
              <span key={b} className="text-[9px] font-medium px-2.5 py-1 rounded-full bg-warm border border-border text-muted-foreground flex items-center gap-1">
                <Shield className="w-2.5 h-2.5" /> {b}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Payment Schedule & Legal section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Payment Schedule */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border bg-surface-elevated shadow-clay p-5">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-navy" />
            <h2 className="text-sm font-semibold text-foreground">Upcoming Payments</h2>
          </div>
          <div className="space-y-2">
            {paymentSchedule.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-warm/60 border border-border/40 hover:bg-warm transition-colors"
              >
                <div>
                  <div className="text-xs font-medium text-foreground">{p.date}</div>
                  <div className="text-[10px] text-muted-foreground">Principal: {p.principal} · Interest: {p.interest}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground">{p.amount}</div>
                  <div className="text-[9px] text-muted-foreground">Bal: {p.balance}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lawyer coordination section */}
        {app.lawyerTasks && app.lawyerTasks.length > 0 && (
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="rounded-2xl border border-border card-gradient-lavender shadow-clay p-5">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-lavender" />
              <h2 className="text-sm font-semibold text-foreground">Legal & Closing</h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-lavender/15 text-lavender font-medium">
                {app.lawyerTasks.filter(t => t.status === "completed").length}/{app.lawyerTasks.length} complete
              </span>
            </div>
            <div className="space-y-2">
              {app.lawyerTasks.map((task) => (
                <div key={task.id} className="rounded-xl bg-surface-elevated border border-border p-3 flex items-start gap-3">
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
                    <div className="text-[10px] text-muted-foreground mt-0.5">{task.assignedTo}</div>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                    task.status === "completed" ? "bg-sage/15 text-sage" :
                    task.status === "in-progress" ? "bg-sky/15 text-sky" :
                    task.status === "blocked" ? "bg-coral/15 text-coral" : "bg-warm text-muted-foreground"
                  }`}>{task.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Upload Modal */}
      <Modal open={uploadModal} onClose={() => setUploadModal(false)} title="Upload Documents">
        <div
          className="border-2 border-dashed border-sky/30 rounded-xl p-8 text-center hover:border-sky/50 transition-colors mb-4"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <Upload className="w-8 h-8 text-sky mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground mb-1">Drag and drop files here</p>
          <p className="text-xs text-muted-foreground mb-3">PDF, JPG, PNG up to 10MB each</p>
          <input ref={fileInputRef} type="file" multiple className="hidden" onChange={handleFileUpload} accept=".pdf,.jpg,.jpeg,.png" />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="text-xs">
            Browse Files
          </Button>
        </div>
        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-medium text-foreground">Uploaded files:</div>
            {uploadedFiles.map((f, i) => (
              <div key={i} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-sage/10 border border-sage/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                <span className="text-foreground">{f}</span>
                <button className="ml-auto text-muted-foreground hover:text-coral" onClick={() => setUploadedFiles(prev => prev.filter((_, idx) => idx !== i))}>
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Message Broker Modal */}
      <Modal open={messageModal} onClose={() => { setMessageModal(false); setMessageSent(false); }} title="Message Your Broker">
        <div className="flex items-center gap-3 mb-4 p-3 rounded-xl card-gradient-navy border border-border">
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-xs font-medium shadow-glow-navy">TH</div>
          <div>
            <div className="text-sm font-medium text-foreground">{app.assignedBroker}</div>
            <div className="text-xs text-muted-foreground">Mortgage Agent, Level 2</div>
          </div>
          <div className="ml-auto flex gap-1.5">
            <Button variant="ghost" size="icon" className="w-8 h-8"><Phone className="w-3.5 h-3.5 text-sage" /></Button>
            <Button variant="ghost" size="icon" className="w-8 h-8"><Mail className="w-3.5 h-3.5 text-sky" /></Button>
          </div>
        </div>
        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {(app.notes || []).filter(n => !n.internal).map((note, i) => (
            <div key={i} className={`text-xs p-2.5 rounded-xl ${note.author === "System" ? "bg-warm text-muted-foreground italic" : "bg-sky/5 border border-sky/10"}`}>
              <span className="font-medium text-foreground">{note.author}:</span> {note.text}
              <div className="text-[9px] mt-1 text-muted-foreground/60">{note.date}</div>
            </div>
          ))}
        </div>
        {messageSent && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-sage font-medium mb-3 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Message sent successfully
          </motion.div>
        )}
        <div className="flex gap-2">
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sky/20"
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <Button variant="hero" size="sm" onClick={handleSendMessage} className="gap-1">
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
      </Modal>

      {/* Stakeholder Modal */}
      <Modal open={stakeholderModal} onClose={() => setStakeholderModal(false)} title="Your Mortgage Team">
        <p className="text-xs text-muted-foreground mb-4">Everyone involved in your mortgage application, all in one place.</p>
        <div className="space-y-3">
          {(app.stakeholders || []).map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:shadow-clay transition-all">
              <div className={`w-10 h-10 rounded-full ${STAKEHOLDER_COLORS[s.role]} flex items-center justify-center text-xs font-medium shadow-clay`}>
                {s.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{s.name}</div>
                <div className="text-[10px] text-muted-foreground capitalize flex items-center gap-1">{ROLE_ICONS[s.role]} {s.role}</div>
                {s.firm && <div className="text-[10px] text-muted-foreground">{s.firm}</div>}
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="w-7 h-7"><Phone className="w-3 h-3 text-sage" /></Button>
                <Button variant="ghost" size="icon" className="w-7 h-7"><Mail className="w-3 h-3 text-sky" /></Button>
              </div>
              <div className={`w-2.5 h-2.5 rounded-full ${s.status === "active" ? "bg-sage" : s.status === "completed" ? "bg-navy" : "bg-amber"}`} />
            </div>
          ))}
        </div>
      </Modal>

      {/* Calculator Modal */}
      <Modal open={calcModal} onClose={() => setCalcModal(false)} title="Mortgage Calculator">
        <MortgageCalculator />
      </Modal>

      {/* Comment Modal */}
      <Modal open={!!commentModal} onClose={() => { setCommentModal(null); setCommentText(""); }} title="Add Comment">
        <div className="flex gap-2">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sky/20"
            placeholder="Write a comment..."
            onKeyDown={(e) => { if (e.key === "Enter" && commentModal) { handleAddComment(commentModal); setCommentModal(null); } }}
          />
          <Button variant="hero" size="sm" onClick={() => { if (commentModal) { handleAddComment(commentModal); setCommentModal(null); } }}>
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
      </Modal>
    </div>
  );
}
