import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Loader2, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { UploadJob, UploadStatus } from "@/lib/types";

const STATUS_COPY: Record<UploadStatus, { label: string; tone: string }> = {
  queued: { label: "Queued", tone: "text-muted-foreground" },
  fetching: { label: "Fetching reel metadata", tone: "text-cyan-glow" },
  streaming: { label: "Streaming source", tone: "text-cyan-glow" },
  uploading: { label: "Uploading to Drive", tone: "text-nebula-glow" },
  completed: { label: "Saved to Drive", tone: "text-emerald-400" },
  failed: { label: "Failed", tone: "text-destructive" },
};

function fmtBytes(n?: number) {
  if (!n) return "—";
  const u = ["B", "KB", "MB", "GB"];
  let i = 0;
  let v = n;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(1)} ${u[i]}`;
}

export function UploadProgress({ job, onDone }: { job: UploadJob; onDone: () => void }) {
  const done = job.status === "completed";
  const failed = job.status === "failed";
  const pct = Math.round((job.progress ?? 0) * 100);
  const status = STATUS_COPY[job.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden rounded-3xl glass-strong p-6 sm:p-8"
    >
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-nebula/20 blur-3xl" />

      <div className="relative space-y-6">
        <div className="flex items-start gap-4">
          {job.thumbnail ? (
            <img
              src={job.thumbnail}
              alt=""
              className="h-20 w-20 rounded-xl object-cover ring-1 ring-white/10"
            />
          ) : (
            <div className="h-20 w-20 rounded-xl gradient-nebula animate-gradient grid place-items-center">
              {done ? (
                <CheckCircle2 className="h-8 w-8 text-white" />
              ) : failed ? (
                <XCircle className="h-8 w-8 text-white" />
              ) : (
                <Loader2 className="h-8 w-8 text-white animate-spin" />
              )}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className={`text-xs font-medium uppercase tracking-wider ${status.tone}`}>
              {status.label}
            </p>
            <h3 className="mt-1 text-lg font-semibold truncate">
              {job.title ?? "Untitled clip"}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              → {job.folderName}
            </p>
          </div>
        </div>

        {!failed && (
          <div className="space-y-2">
            <Progress value={done ? 100 : pct} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {fmtBytes(job.bytesUploaded)}
                {job.totalBytes ? ` / ${fmtBytes(job.totalBytes)}` : ""}
              </span>
              <span>{done ? "100%" : `${pct}%`}</span>
            </div>
          </div>
        )}

        {failed && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            {job.error ?? "Something went wrong while uploading."}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {done && job.driveFileLink && (
            <a href={job.driveFileLink} target="_blank" rel="noreferrer" className="flex-1">
              <Button variant="nebula" className="w-full">
                <ExternalLink className="h-4 w-4" />
                Open in Drive
              </Button>
            </a>
          )}
          {(done || failed) && (
            <Button variant="glass" onClick={onDone} className="flex-1">
              <RotateCcw className="h-4 w-4" />
              Upload another
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
