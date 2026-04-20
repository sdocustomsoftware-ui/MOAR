/* Demo data for MOAR mortgage portal */

export type UserRole = "client" | "broker";

export type StakeholderRole = "broker" | "client" | "lawyer" | "appraiser" | "lender" | "insurer";

export interface Stakeholder {
  id: string;
  name: string;
  role: StakeholderRole;
  email: string;
  phone: string;
  firm?: string;
  avatar?: string;
  status: "active" | "pending" | "completed";
}

export interface MortgageStage {
  id: number;
  name: string;
  description: string;
  status: "completed" | "active" | "upcoming";
  completedDate?: string;
}

export interface TodoItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  stage: number;
  priority: "high" | "medium" | "low";
  dueDate?: string;
  assignedTo?: string;
  comments?: { author: string; text: string; date: string }[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  status: "uploaded" | "pending" | "approved" | "rejected";
  uploadedDate?: string;
  size?: string;
  comments?: { author: string; text: string; date: string }[];
}

export interface LawyerTask {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "blocked";
  assignedTo: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
}

export interface ClientApplication {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  mortgageAmount: number;
  currentStage: number;
  stages: MortgageStage[];
  todos: TodoItem[];
  documents: Document[];
  lastUpdated: string;
  assignedBroker: string;
  stakeholders?: Stakeholder[];
  lawyerTasks?: LawyerTask[];
  notes?: { author: string; text: string; date: string; internal: boolean }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "action" | "success" | "warning";
  date: string;
  read: boolean;
}

export const MORTGAGE_STAGES: MortgageStage[] = [
  { id: 1, name: "Application", description: "Complete your mortgage application", status: "completed", completedDate: "2026-03-28" },
  { id: 2, name: "Document Collection", description: "Gather and upload required documents", status: "active" },
  { id: 3, name: "Review & Submission", description: "Broker reviews and submits to lenders", status: "upcoming" },
  { id: 4, name: "Lender Processing", description: "Lender underwrites your application", status: "upcoming" },
  { id: 5, name: "Approval & Conditions", description: "Meet outstanding conditions for approval", status: "upcoming" },
  { id: 6, name: "Closing & Funding", description: "Final signing and mortgage funding", status: "upcoming" },
];

export const DEMO_STAKEHOLDERS: Stakeholder[] = [
  { id: "s1", name: "Tyler Hibbs", role: "broker", email: "tyler@moar.ca", phone: "(905) 555-0100", firm: "MOAR Mortgage Architects", status: "active" },
  { id: "s2", name: "Marcus Johnson", role: "client", email: "marcus.johnson@email.com", phone: "(905) 555-0147", status: "active" },
  { id: "s3", name: "Jennifer Walsh", role: "lawyer", email: "j.walsh@walshlaw.ca", phone: "(905) 555-0234", firm: "Walsh & Associates", status: "active" },
  { id: "s4", name: "Mike Torres", role: "appraiser", email: "mike@niagaraappraisals.ca", phone: "(289) 555-0456", firm: "Niagara Appraisals Inc.", status: "pending" },
  { id: "s5", name: "TD Bank Underwriting", role: "lender", email: "underwriting@td.com", phone: "1-800-555-0199", firm: "TD Canada Trust", status: "pending" },
  { id: "s6", name: "CMHC Insurance", role: "insurer", email: "applications@cmhc.ca", phone: "1-800-555-0300", firm: "CMHC", status: "pending" },
];

export const DEMO_LAWYER_TASKS: LawyerTask[] = [
  { id: "lt1", title: "Title search completed", description: "Run title search on property at 42 Lakeview Drive", status: "completed", assignedTo: "Jennifer Walsh", dueDate: "2026-04-20", priority: "high" },
  { id: "lt2", title: "Review purchase agreement", description: "Review and flag any issues with the Agreement of Purchase and Sale", status: "in-progress", assignedTo: "Jennifer Walsh", dueDate: "2026-04-22", priority: "high" },
  { id: "lt3", title: "Prepare mortgage documents", description: "Draft mortgage registration documents for closing", status: "pending", assignedTo: "Jennifer Walsh", dueDate: "2026-04-28", priority: "medium" },
  { id: "lt4", title: "Coordinate closing date", description: "Confirm closing date with all parties and arrange key exchange", status: "pending", assignedTo: "Jennifer Walsh", dueDate: "2026-05-01", priority: "medium" },
  { id: "lt5", title: "Trust account disbursement", description: "Prepare trust account for closing disbursements", status: "pending", assignedTo: "Jennifer Walsh", dueDate: "2026-05-02", priority: "low" },
];

export const CLIENT_TODOS: TodoItem[] = [
  {
    id: "t1", title: "Upload T4 tax slips (2025)", description: "Please upload your most recent T4 statement from your employer.",
    completed: true, stage: 2, priority: "high", dueDate: "2026-04-10", assignedTo: "Marcus Johnson",
    comments: [{ author: "Tyler Hibbs", text: "Received and verified. Thank you.", date: "2026-04-08" }],
  },
  {
    id: "t2", title: "Upload Notice of Assessment", description: "Your most recent CRA Notice of Assessment is required.",
    completed: true, stage: 2, priority: "high", dueDate: "2026-04-10", assignedTo: "Marcus Johnson",
  },
  {
    id: "t3", title: "Provide bank statements (90 days)", description: "Upload your primary chequing account statements for the last 90 days.",
    completed: false, stage: 2, priority: "high", dueDate: "2026-04-18", assignedTo: "Marcus Johnson",
    comments: [{ author: "Tyler Hibbs", text: "Only need the primary account, not savings.", date: "2026-04-12" }],
  },
  {
    id: "t4", title: "Employment letter", description: "A current letter from your employer confirming position, salary, and start date.",
    completed: false, stage: 2, priority: "medium", dueDate: "2026-04-20", assignedTo: "Marcus Johnson",
  },
  {
    id: "t5", title: "Property listing / purchase agreement", description: "Upload the signed Agreement of Purchase and Sale.",
    completed: false, stage: 2, priority: "high", dueDate: "2026-04-22", assignedTo: "Marcus Johnson",
  },
  {
    id: "t6", title: "Government-issued photo ID", description: "A clear scan of your driver's licence or passport.",
    completed: true, stage: 1, priority: "medium", assignedTo: "Marcus Johnson",
  },
  {
    id: "t7", title: "Void cheque or direct deposit form", description: "For mortgage payment setup.",
    completed: false, stage: 2, priority: "low", dueDate: "2026-04-25", assignedTo: "Marcus Johnson",
  },
];

export const CLIENT_DOCUMENTS: Document[] = [
  { id: "d1", name: "T4_2025_JohnsonM.pdf", type: "Tax Document", status: "approved", uploadedDate: "2026-04-07", size: "245 KB" },
  { id: "d2", name: "NOA_2025_JohnsonM.pdf", type: "Tax Document", status: "approved", uploadedDate: "2026-04-08", size: "180 KB" },
  { id: "d3", name: "DriversLicence_Front.jpg", type: "Identification", status: "approved", uploadedDate: "2026-03-29", size: "1.2 MB" },
  { id: "d4", name: "DriversLicence_Back.jpg", type: "Identification", status: "approved", uploadedDate: "2026-03-29", size: "980 KB" },
];

export const CLIENT_NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "Document approved", message: "Your Notice of Assessment has been reviewed and approved.", type: "success", date: "2026-04-12", read: false },
  { id: "n2", title: "Action required", message: "Please upload your bank statements by April 18.", type: "action", date: "2026-04-12", read: false },
  { id: "n3", title: "New comment", message: "Tyler added a note to your bank statements task.", type: "info", date: "2026-04-12", read: true },
  { id: "n4", title: "Application submitted", message: "Your initial application has been received.", type: "success", date: "2026-03-28", read: true },
  { id: "n5", title: "Lawyer assigned", message: "Jennifer Walsh has been assigned to handle your closing.", type: "info", date: "2026-04-14", read: false },
];

export const DEMO_APPLICATION: ClientApplication = {
  id: "APP-2026-0847",
  clientName: "Marcus Johnson",
  email: "marcus.johnson@email.com",
  phone: "(905) 555-0147",
  propertyAddress: "42 Lakeview Drive, Niagara-on-the-Lake, ON L0S 1J0",
  mortgageAmount: 485000,
  currentStage: 2,
  stages: MORTGAGE_STAGES,
  todos: CLIENT_TODOS,
  documents: CLIENT_DOCUMENTS,
  lastUpdated: "2026-04-12",
  assignedBroker: "Tyler Hibbs",
  stakeholders: DEMO_STAKEHOLDERS,
  lawyerTasks: DEMO_LAWYER_TASKS,
  notes: [
    { author: "Tyler Hibbs", text: "Client has strong credit profile. Pre-qualified with two lenders.", date: "2026-04-05", internal: true },
    { author: "Tyler Hibbs", text: "Marcus, I've started reviewing your documents. Looking great so far.", date: "2026-04-09", internal: false },
    { author: "Jennifer Walsh", text: "Title search clean. No liens or encumbrances found.", date: "2026-04-14", internal: true },
    { author: "System", text: "Application moved to Document Collection stage.", date: "2026-03-28", internal: false },
  ],
};

export const BROKER_CLIENTS: ClientApplication[] = [
  DEMO_APPLICATION,
  {
    id: "APP-2026-0832",
    clientName: "Sarah Chen",
    email: "sarah.chen@email.com",
    phone: "(289) 555-0293",
    propertyAddress: "118 Queen Street, St. Catharines, ON L2R 5G8",
    mortgageAmount: 620000,
    currentStage: 4,
    stages: MORTGAGE_STAGES.map((s, i) => ({
      ...s,
      status: i < 3 ? "completed" as const : i === 3 ? "active" as const : "upcoming" as const,
      completedDate: i < 3 ? "2026-04-0" + (i + 1) : undefined,
    })),
    todos: [],
    documents: [],
    lastUpdated: "2026-04-11",
    assignedBroker: "Tyler Hibbs",
    stakeholders: DEMO_STAKEHOLDERS.map(s => ({ ...s, id: s.id + "-sc" })),
    notes: [{ author: "Tyler Hibbs", text: "Lender review in progress. Expected 5 business days.", date: "2026-04-11", internal: true }],
  },
  {
    id: "APP-2026-0819",
    clientName: "David & Priya Patel",
    email: "david.patel@email.com",
    phone: "(905) 555-0381",
    propertyAddress: "7 Vineyard Crescent, Grimsby, ON L3M 4E2",
    mortgageAmount: 390000,
    currentStage: 5,
    stages: MORTGAGE_STAGES.map((s, i) => ({
      ...s,
      status: i < 4 ? "completed" as const : i === 4 ? "active" as const : "upcoming" as const,
      completedDate: i < 4 ? "2026-03-" + (20 + i) : undefined,
    })),
    todos: [],
    documents: [],
    lastUpdated: "2026-04-10",
    assignedBroker: "Tyler Hibbs",
    stakeholders: DEMO_STAKEHOLDERS.map(s => ({ ...s, id: s.id + "-dp" })),
    notes: [{ author: "Tyler Hibbs", text: "Awaiting final appraisal condition. Should close within 2 weeks.", date: "2026-04-10", internal: true }],
  },
  {
    id: "APP-2026-0851",
    clientName: "Emma Tremblay",
    email: "emma.t@email.com",
    phone: "(289) 555-0122",
    propertyAddress: "55 Main Street W, Welland, ON L3C 3X3",
    mortgageAmount: 275000,
    currentStage: 1,
    stages: MORTGAGE_STAGES.map((s, i) => ({
      ...s,
      status: i === 0 ? "active" as const : "upcoming" as const,
    })),
    todos: [],
    documents: [],
    lastUpdated: "2026-04-13",
    assignedBroker: "Tyler Hibbs",
    notes: [{ author: "Tyler Hibbs", text: "First-time buyer. Will need extra guidance through process.", date: "2026-04-13", internal: true }],
  },
  {
    id: "APP-2026-0803",
    clientName: "Robert & Lisa Kim",
    email: "r.kim@email.com",
    phone: "(905) 555-0467",
    propertyAddress: "200 Geneva Street, St. Catharines, ON L2R 4M2",
    mortgageAmount: 715000,
    currentStage: 6,
    stages: MORTGAGE_STAGES.map((s) => ({
      ...s,
      status: "completed" as const,
      completedDate: "2026-03-15",
    })),
    todos: [],
    documents: [],
    lastUpdated: "2026-04-08",
    assignedBroker: "Tyler Hibbs",
    notes: [{ author: "Tyler Hibbs", text: "Closing scheduled for April 20. All conditions met.", date: "2026-04-08", internal: true }],
  },
];

export const STAGE_LABELS = [
  "Application",
  "Document Collection",
  "Review & Submission",
  "Lender Processing",
  "Approval & Conditions",
  "Closing & Funding",
];

export const UNSPLASH_IMAGES = {
  niagaraHero: "https://images.unsplash.com/photo-1489447068241-b3490214e879?w=1200&q=80",
  house1: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
  house2: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
  house3: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  house4: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  handshake: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  family: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=600&q=80",
  documents: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  cityscape: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80",
  keys: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
};

export const STAKEHOLDER_COLORS: Record<StakeholderRole, string> = {
  broker: "bg-navy text-primary-foreground",
  client: "bg-sky text-primary-foreground",
  lawyer: "bg-lavender text-primary-foreground",
  appraiser: "bg-amber text-primary-foreground",
  lender: "bg-teal text-primary-foreground",
  insurer: "bg-coral text-primary-foreground",
};
