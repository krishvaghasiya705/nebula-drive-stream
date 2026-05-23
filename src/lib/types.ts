export type Provider = "instagram" | "tiktok" | "youtube" | "twitter";

export interface DriveFolder {
  id: string;
  name: string;
  modifiedTime?: string;
}

export interface GoogleUser {
  email: string;
  name: string;
  picture?: string;
}

export interface MeResponse {
  authenticated: boolean;
  user: GoogleUser | null;
}

export type UploadStatus =
  | "queued"
  | "fetching"
  | "streaming"
  | "uploading"
  | "completed"
  | "failed";

export interface UploadJob {
  id: string;
  url: string;
  provider: Provider;
  status: UploadStatus;
  progress: number; // 0..1
  bytesUploaded?: number;
  totalBytes?: number;
  title?: string;
  thumbnail?: string;
  folderId: string;
  folderName: string;
  driveFileId?: string;
  driveFileLink?: string;
  error?: string;
  createdAt: string;
}

export type FolderTarget =
  | { mode: "existing"; folderId: string; folderName: string }
  | { mode: "new"; folderName: string };

export interface UploadRequest {
  url: string;
  target: FolderTarget;
}
