import type { AnalysisStatus, PlatformId } from "./platform";

export interface MediaFormat {
  id: string;
  label: string;
  container?: string;
  quality?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
  hasAudio?: boolean;
  expiresAt?: string;
  /** Download endpoint (/api/download?token=...) or worker-backed token endpoint. */
  href: string;
}

export interface MediaInfo {
  title?: string;
  creator?: string;
  creatorUrl?: string;
  thumbnailUrl?: string;
  previewUrl?: string;
  durationSeconds?: number;
  width?: number;
  height?: number;
  resolution?: string;
  videoCodec?: string;
  audioCodec?: string;
  hasAudio?: boolean;
  fileSizeBytes?: number;
  sourceKind?: "platform" | "upload" | "direct_url";
  mediaType?: "video" | "image" | "audio" | "post" | "unknown";
  canonicalUrl: string;
  /** Downloadable formats for this media item. */
  formats: MediaFormat[];
}

export interface MediaAction {
  id: string;
  label: string;
  description?: string;
  href: string;
  kind: "open_original" | "official_help" | "download";
}

export interface AnalysisResult {
  status: AnalysisStatus;
  platform: PlatformId | null;
  platformName?: string;
  sourceKind?: "platform" | "upload" | "direct_url";
  /** User-facing explanation for any non-"ok" status (and context for "ok"). */
  message?: string;
  errorCode?: string;
  expiresAt?: string;
  media?: MediaInfo;
  actions: MediaAction[];
  /** Statement of whether downloadable files were extracted. */
  downloadSupport: "available" | "not_offered" | "unknown";
  notices?: string[];
}
