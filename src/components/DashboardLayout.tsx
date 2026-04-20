import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Bell, ArrowLeftRight, FileText, BarChart3, Scale, Home, Menu, X, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import moarLogo from "@/assets/moar-logo-dark-wide.png";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, switchRole, role } = useAuth();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  const navLinks = role === "broker" ? [
    { to: "/dashboard" as const, label: "Dashboard", icon: Home },
    { to: "/pipeline" as const, label: "Pipeline", icon: BarChart3 },
    { to: "/documents" as const, label: "Documents", icon: FileText },
    { to: "/status" as const, label: "Status", icon: Users },
  ] : [
    { to: "/dashboard" as const, label: "Dashboard", icon: Home },
    { to: "/documents" as const, label: "Documents", icon: FileText },
    { to: "/status" as const, label: "Status", icon: BarChart3 },
    { to: "/onboarding" as const, label: "Application", icon: Scale },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-surface-elevated/90 backdrop-blur-xl border-b border-border shadow-clay">
        <div className="mx-auto max-w-7xl flex items-center justify-between h-14 px-4 md:px-8">
          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/dashboard" className="flex items-center gap-2">
              <img src={moarLogo} alt="MOAR" className="h-7 w-auto max-w-[140px]" width={1584} height={672} />
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to}
                  activeProps={{ className: "bg-navy/10 text-navy font-medium" }}
                  className="text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg transition-all hover:bg-warm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {/* Role badge */}
            <span className={`hidden md:inline-flex text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
              role === "broker" ? "bg-navy/10 text-navy" : "bg-sky/10 text-sky"
            }`}>
              {role}
            </span>
            <Button variant="ghost" size="icon" className="relative w-8 h-8" onClick={switchRole} title={`Switch to ${role === "broker" ? "client" : "broker"} view`}>
              <ArrowLeftRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="relative w-8 h-8">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-coral" />
            </Button>
            <div className="hidden md:flex items-center gap-2 ml-1 pl-3 border-l border-border">
              <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-[10px] font-bold shadow-clay">
                {user?.name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "U"}
              </div>
              <div className="text-xs">
                <div className="font-medium text-foreground">{user?.name}</div>
                <div className="text-muted-foreground capitalize">{role}</div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={handleLogout} title="Sign out">
              <LogOut className="w-4 h-4 text-muted-foreground" />
            </Button>
            {/* Mobile menu toggle */}
            <Button variant="ghost" size="icon" className="w-8 h-8 md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>
        {/* Mobile nav */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map(link => (
                  <Link key={link.to} to={link.to}
                    onClick={() => setMobileMenu(false)}
                    activeProps={{ className: "bg-navy/10 text-navy font-medium" }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-2.5 rounded-lg transition-all"
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-border flex items-center gap-2 px-3 py-2">
                  <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-primary-foreground text-[10px] font-bold">
                    {user?.name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "U"}
                  </div>
                  <div className="text-xs">
                    <div className="font-medium text-foreground">{user?.name}</div>
                    <div className="text-muted-foreground capitalize">{role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <main className="mx-auto max-w-7xl px-4 md:px-8 py-6 md:py-8">
        {children}
      </main>
    </div>
  );
}
