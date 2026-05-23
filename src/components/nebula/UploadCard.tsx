import { motion } from "framer-motion";
import { Link2, Rocket, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FolderPicker } from "./FolderPicker";
import { UploadProgress } from "./UploadProgress";
import { useAuth } from "@/hooks/useAuth";
import { useUpload } from "@/hooks/useUpload";
import type { FolderTarget } from "@/lib/types";

const URL_PATTERNS = [
  /instagram\.com\/(reel|p|tv)\//i,
  /tiktok\.com\//i,
  /youtube\.com\/(shorts|watch)/i,
  /youtu\.be\//i,
  /(twitter|x)\.com\//i,
];

export function UploadCard() {
  const { isAuthenticated } = useAuth();
  const { job, isStarting, start, reset } = useUpload();
  const [url, setUrl] = useState("");
  const [target, setTarget] = useState<FolderTarget | null>(null);

  const valid = URL_PATTERNS.some((p) => p.test(url));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isAuthenticated) return toast.error("Connect your Google account first.");
    if (!valid) return toast.error("Paste a valid Instagram / TikTok / Shorts / X URL.");
    if (!target) return toast.error("Pick a destination folder.");
    if (target.mode === "new" && !target.folderName.trim())
      return toast.error("Name your new folder.");
    try {
      await start({ url, target });
    } catch {
      /* toast handled in hook */
    }
  }

  if (job) {
    return (
      <UploadProgress
        job={job}
        onDone={() => {
          reset();
          setUrl("");
        }}
      />
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-3xl glass-strong p-6 sm:p-8 animate-pulse-glow"
    >
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-nebula/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Paste a reel URL</h2>
          <p className="text-sm text-muted-foreground mt-1">
            We stream it straight from the source into your Google Drive. Nothing
            ever touches your device.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">
            Video URL
          </label>
          <div className="relative">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://instagram.com/reel/…"
              className="pl-9 h-12 bg-white/5 border-white/10 text-base"
            />
          </div>
          {url && !valid && (
            <p className="text-xs text-destructive">
              Unsupported URL — try Instagram, TikTok, YouTube Shorts, or X.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">
            Destination
          </label>
          <FolderPicker value={target} onChange={setTarget} enabled={isAuthenticated} />
        </div>

        <Button
          type="submit"
          variant="nebula"
          size="lg"
          disabled={isStarting || !isAuthenticated}
          className="w-full h-12 text-base"
        >
          {isStarting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Starting…
            </>
          ) : (
            <>
              <Rocket className="h-4 w-4" /> Stream to Drive
            </>
          )}
        </Button>

        {!isAuthenticated && (
          <p className="text-center text-xs text-muted-foreground">
            Connect your Google account to start uploading.
          </p>
        )}
      </div>
    </motion.form>
  );
}
