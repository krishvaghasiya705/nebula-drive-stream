import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cloud,
  FolderTree,
  Layers,
  Lock,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/nebula/Navbar";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NebulaDrop — Paste. Stream. Store." },
      {
        name: "description",
        content:
          "Directly archive social media videos into your Google Drive with zero local downloads.",
      },
    ],
  }),
  component: LandingPage,
});

const FEATURES = [
  {
    icon: Zap,
    title: "Zero local downloads",
    body: "Video is streamed source-to-Drive on the backend. Your device never holds the file.",
  },
  {
    icon: FolderTree,
    title: "Smart folder routing",
    body: "Pick any existing Drive folder, or spin up a fresh one in a single click.",
  },
  {
    icon: Lock,
    title: "Tokens stay backend-side",
    body: "Google OAuth happens in httpOnly cookies. Access tokens never touch the frontend.",
  },
  {
    icon: Layers,
    title: "Multi-platform ready",
    body: "Instagram today. TikTok, YouTube Shorts and X are one extractor away.",
  },
];

const STEPS = [
  { n: "01", t: "Connect Google", b: "Authorize Drive access in seconds." },
  { n: "02", t: "Paste a reel URL", b: "Instagram, TikTok, Shorts, X — your pick." },
  { n: "03", t: "Choose a folder", b: "Existing or brand new — your call." },
  { n: "04", t: "Watch it land", b: "Live progress as bytes stream into Drive." },
];

function LandingPage() {
  const { isAuthenticated, loginUrl } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative px-4 sm:px-6 pt-12 sm:pt-20 pb-32">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs"
          >
            <Sparkles className="h-3 w-3 text-cyan-glow" />
            <span className="text-muted-foreground">Streaming uploads, no temp files</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            Paste. Stream.{" "}
            <span className="text-gradient-nebula animate-gradient">Store.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Directly archive social media videos into your Google Drive with
            zero local downloads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button variant="nebula" size="lg" className="h-12 px-7 text-base">
                  Open dashboard <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <a href={loginUrl}>
                <Button variant="nebula" size="lg" className="h-12 px-7 text-base">
                  <Rocket className="h-4 w-4" /> Connect Google
                </Button>
              </a>
            )}
            <Link to="/dashboard">
              <Button variant="glass" size="lg" className="h-12 px-7 text-base">
                Try the dashboard
              </Button>
            </Link>
          </motion.div>

          {/* Floating preview card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-20 mx-auto max-w-2xl"
          >
            <div className="relative rounded-3xl glass-strong p-2 animate-pulse-glow">
              <div className="rounded-2xl bg-black/40 p-6 text-left font-mono text-sm">
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
                </div>
                <p><span className="text-muted-foreground">$</span> <span className="text-cyan-glow">nebula</span> stream</p>
                <p className="text-muted-foreground">→ fetching reel metadata…</p>
                <p className="text-muted-foreground">→ piping source → Google Drive…</p>
                <p className="text-emerald-400">✓ Saved to /Reels Archive (12.4 MB)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative px-4 sm:px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl font-bold">
              Built for <span className="text-gradient-nebula">archivists</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              A backend-streaming pipeline wrapped in a UI that doesn't get in
              the way.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-3xl glass p-6 hover:border-nebula transition"
              >
                <div className="h-10 w-10 rounded-xl gradient-nebula grid place-items-center mb-4 group-hover:scale-110 transition">
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display font-bold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative px-4 sm:px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl font-bold">How it works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative rounded-3xl glass p-6"
              >
                <span className="font-display text-3xl font-bold text-gradient-nebula">
                  {s.n}
                </span>
                <h3 className="mt-3 font-bold">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-4 sm:px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-3xl glass-strong p-10 sm:p-14 text-center animate-pulse-glow">
          <Cloud className="mx-auto h-10 w-10 text-cyan-glow mb-4" />
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Your reels deserve a permanent home.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Set up takes one click. Streaming is instant.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/dashboard">
              <Button variant="nebula" size="lg" className="h-12 px-8 text-base">
                Launch dashboard <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-6 py-8 text-center text-xs text-muted-foreground">
        NebulaDrop · Built for the open archive
      </footer>
    </div>
  );
}
