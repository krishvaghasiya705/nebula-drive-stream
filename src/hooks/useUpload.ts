import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { api, ApiError } from "@/lib/api";
import type { UploadJob, UploadRequest } from "@/lib/types";

/**
 * Drives a single upload from kickoff through completion. Subscribes to the
 * backend SSE progress stream so the UI reflects fetching → streaming →
 * uploading → completed in real time.
 */
export function useUpload() {
  const [job, setJob] = useState<UploadJob | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const esRef = useRef<EventSource | null>(null);

  const closeStream = useCallback(() => {
    esRef.current?.close();
    esRef.current = null;
  }, []);

  useEffect(() => closeStream, [closeStream]);

  const subscribe = useCallback((id: string) => {
    closeStream();
    const es = api.streamUploadProgress(id);
    esRef.current = es;
    es.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data) as UploadJob;
        setJob(data);
        if (data.status === "completed") {
          toast.success("Uploaded to Google Drive", { description: data.title ?? data.url });
          closeStream();
        } else if (data.status === "failed") {
          toast.error("Upload failed", { description: data.error ?? "Unknown error" });
          closeStream();
        }
      } catch {
        /* ignore malformed events */
      }
    };
    es.onerror = () => {
      // Fall back to polling on stream failure
      closeStream();
      const poll = setInterval(async () => {
        try {
          const next = await api.getUpload(id);
          setJob(next);
          if (next.status === "completed" || next.status === "failed") {
            clearInterval(poll);
          }
        } catch {
          clearInterval(poll);
        }
      }, 2000);
    };
  }, [closeStream]);

  const start = useCallback(
    async (payload: UploadRequest) => {
      setIsStarting(true);
      try {
        const created = await api.startUpload(payload);
        setJob(created);
        subscribe(created.id);
        toast("Upload started", { description: "Streaming directly into Google Drive…" });
        return created;
      } catch (err) {
        const message = err instanceof ApiError ? err.message : "Failed to start upload";
        toast.error(message);
        throw err;
      } finally {
        setIsStarting(false);
      }
    },
    [subscribe],
  );

  const reset = useCallback(() => {
    closeStream();
    setJob(null);
  }, [closeStream]);

  return { job, isStarting, start, reset };
}
