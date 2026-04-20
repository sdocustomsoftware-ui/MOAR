import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/LandingPage";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "MOAR — Your Mortgage, Simplified" },
      { name: "description", content: "The most trusted client-facing mortgage portal in Canada. Real-time status tracking, secure document uploads, and a calm journey from application to closing." },
      { property: "og:title", content: "MOAR — Your Mortgage, Simplified" },
      { property: "og:description", content: "A calm, transparent portal where every step of your mortgage journey is visible, organized, and under control." },
      { property: "og:type", content: "website" },
    ],
  }),
});
