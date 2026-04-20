import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ClientDashboard } from "@/components/ClientDashboard";
import { BrokerDashboard } from "@/components/BrokerDashboard";
import { useEffect } from "react";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({
    meta: [
      { title: "Dashboard — MOAR" },
      { name: "description", content: "Your mortgage application dashboard." },
    ],
  }),
});

function DashboardPage() {
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return (
    <DashboardLayout>
      {role === "client" ? <ClientDashboard /> : <BrokerDashboard />}
    </DashboardLayout>
  );
}
