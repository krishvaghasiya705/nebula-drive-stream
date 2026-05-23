import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Loader2, XCircle, Clock } from "lucide-react";
import { useRecentUploads } from "@/hooks/useRecentUploads";
import { useAuth } from "@/hooks/useAuth";
import type { UploadJob } from "@/lib/types";

function StatusIcon({ job }: { job: UploadJob }) {
  if (job.status === "completed")
    return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
  if (job.status === "failed") return <XCircle className="h-4 w-4 text-destructive" />;
  if (job.status === "queued") return <Clock className="h-4 w-4 text-muted-foreground" />;
  return <Loader2 className="h-4 w-4 text-cyan-glow animate-spin" />;
}

export function RecentUploads() {
  const { isAuthenticated } = useAuth();
  const { data, isLoading } = useRecentUploads(isAuthenticated);
  const uploads = data?.uploads ?? [];

  return (
    <div className="rounded-3xl glass p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold">Recent uploads</h3>
        <span className="text-xs text-muted-foreground">{uploads.length}</span>
      </div>

      {!isAuthenticated ? (
        <p className="text-sm text-muted-foreground py-8 text-center">
          Sign in to see your history.
        </p>
      ) : isLoading ? (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
        </div>
      ) : uploads.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">
          Your archive starts here.
        </p>
      ) : (
        <ul className="space-y-2">
          {uploads.slice(0, 8).map((job, i) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group flex items-center gap-3 rounded-xl p-2 hover:bg-white/5 transition"
            >
              {job.thumbnail ? (
                <img src={job.thumbnail} alt="" className="h-10 w-10 rounded-lg object-cover" />
              ) : (
                <div className="h-10 w-10 rounded-lg gradient-nebula" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{job.title ?? job.url}</p>
                <p className="text-xs text-muted-foreground truncate">{job.folderName}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <StatusIcon job={job} />
                {job.driveFileLink && (
                  <a
                    href={job.driveFileLink}
                    target="_blank"
                    rel="noreferrer"
                    className="opacity-0 group-hover:opacity-100 transition"
                  >
                    <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
