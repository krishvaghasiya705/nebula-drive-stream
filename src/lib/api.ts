// NebulaDrop API client.
//
// All backend calls are routed through this module. The base URL is read from
// VITE_API_BASE_URL (set in .env). The backend is expected to manage Google
// OAuth via httpOnly cookies — tokens are NEVER stored on the frontend.

import type { DriveFolder, MeResponse, UploadJob, UploadRequest } from "./types";

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ?? "";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE_URL) {
    throw new ApiError(
      "Backend API URL is not configured. Set VITE_API_BASE_URL in your environment.",
      0,
    );
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    credentials: "include", // send auth cookies
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

  if (!res.ok) {
    let message = `Request failed with ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
      else if (body?.message) message = body.message;
    } catch {
      /* ignore */
    }
    throw new ApiError(message, res.status);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  // ---------------- Auth ----------------
  getMe: () => request<MeResponse>("/auth/me"),
  loginUrl: () => `${BASE_URL}/auth/google`,
  logout: () => request<void>("/auth/logout", { method: "POST" }),

  // ---------------- Drive ----------------
  listFolders: (query?: string) =>
    request<{ folders: DriveFolder[] }>(
      `/drive/folders${query ? `?q=${encodeURIComponent(query)}` : ""}`,
    ),

  createFolder: (name: string) =>
    request<DriveFolder>("/drive/folders", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  // ---------------- Uploads ----------------
  // Kick off a streaming upload. Backend should return a job id immediately
  // and continue streaming yt-dlp -> Drive in the background.
  startUpload: (payload: UploadRequest) =>
    request<UploadJob>("/uploads", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getUpload: (id: string) => request<UploadJob>(`/uploads/${id}`),

  listUploads: () => request<{ uploads: UploadJob[] }>("/uploads"),

  // Streaming progress via Server-Sent Events. Returns the EventSource so the
  // caller can close it. Backend should emit JSON UploadJob payloads.
  streamUploadProgress: (id: string): EventSource => {
    return new EventSource(`${BASE_URL}/uploads/${id}/stream`, {
      withCredentials: true,
    });
  },
};

export const apiBaseUrl = BASE_URL;
export const isApiConfigured = Boolean(BASE_URL);
