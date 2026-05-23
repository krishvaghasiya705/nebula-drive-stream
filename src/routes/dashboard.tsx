import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { Navbar } from "@/components/nebula/Navbar";
import { UploadCard } from "@/components/nebula/UploadCard";
import { RecentUploads } from "@/components/nebula/RecentUploads";
import { AccountCard } from "@/components/nebula/AccountCard";
import { isApiConfigured } from "@/lib/api";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — NebulaDrop" },
      { name: "description", content: "Stream reels into your Google Drive." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
        {!isApiConfigured && (
          <div className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-amber-200">Backend API not configured</p>
              <p className="text-amber-200/70 mt-1">
                Set <code className="font-mono text-xs">VITE_API_BASE_URL</code> in
                your environment and point it at your NebulaDrop Node backend.
              </p>
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Mission control
          </h1>
          <p className="text-muted-foreground mt-1">
            Paste, point at a folder, and let the backend do the heavy lifting.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UploadCard />
          </div>
          <div className="space-y-6">
            <AccountCard />
            <RecentUploads />
          </div>
        </div>
      </main>
    </div>
  );
}
