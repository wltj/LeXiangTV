export interface SourceConfig {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
}

export interface AppSettings {
  sources: SourceConfig[];
  defaultRoot: string;
  defaultSubdir: string;
  defaultThreads: number;
  maxConcurrentTasks: number;
  keepParts: boolean;
  outputFormat: 'mp4' | 'ts';
  userAgent: string;
}

export interface SiteInfo {
  key: string;
  name: string;
  api: string;
  sourceId: string;
  sourceName: string;
  searchable: boolean;
  header?: Record<string, string>;
}

export interface SearchItem {
  key: string;
  siteName: string;
  sourceName: string;
  vodId: string;
  name: string;
  pic: string;
  remarks: string;
  year: string;
  area: string;
  typeName: string;
  score: string;
  actor: string;
  director: string;
}

export interface Episode {
  name: string;
  url: string;
  index: number;
}

export interface Line {
  name: string;
  episodes: Episode[];
}

export interface VodDetail extends SearchItem {
  content: string;
  referer: string;
  lines: Line[];
}

export interface HlsVariant {
  index: number;
  bandwidth: number;
  resolution: string;
  label: string;
  url: string;
}

export interface ProbeResult {
  kind: 'hls' | 'file';
  isMaster: boolean;
  variants: HlsVariant[];
  duration: number | null;
  segments: number;
  encrypted: boolean;
  /** 估算的整条流体积（字节），无法推算时为 null */
  bytes?: number | null;
}

export type TaskStatus = 'queued' | 'downloading' | 'paused' | 'merging' | 'completed' | 'error';

export interface DownloadTask {
  id: string;
  url: string;
  name: string;
  fileName: string;
  root: string;
  subdir: string;
  threads: number;
  referer: string;
  siteKey: string;
  sourceName: string;
  status: TaskStatus;
  error: string;
  kind: 'hls' | 'file';
  variantIndex: number;
  createdAt: number;
  updatedAt: number;
  totalSegments: number;
  doneSegments: number;
  bytes: number;
  totalBytes: number;
  speed: number;
  filePath: string;
  keepParts: boolean;
  outputFormat: 'mp4' | 'ts';
}

export interface EnvInfo {
  roots: string[];
  dataDir: string;
  ffmpeg: { ok: boolean; version: string };
  platform: string;
  version: string;
}

export interface SettingsResponse extends AppSettings {
  env: EnvInfo;
}

export interface FolderEntry {
  name: string;
  rel: string;
}

export interface FolderListing {
  root: string;
  rel: string;
  dirs: FolderEntry[];
}

export interface SourceTestResult {
  ok: boolean;
  name: string;
  sites: number;
  usable: number;
  multiRepo: boolean;
  sample: string[];
  error?: string;
}

export interface SearchStartEvent {
  type: 'start';
  total: number;
  sites: Array<{ key: string; name: string; sourceName: string }>;
}

export interface SearchResultsEvent {
  type: 'results';
  siteKey: string;
  siteName: string;
  sourceName: string;
  items: SearchItem[];
}

export interface SearchErrorEvent {
  type: 'site-error';
  siteKey: string;
  siteName: string;
  error: string;
}

export interface SearchDoneEvent {
  type: 'done';
  total: number;
  failed: number;
}

export type SearchEvent = SearchStartEvent | SearchResultsEvent | SearchErrorEvent | SearchDoneEvent;

export interface ImportSiteResult {
  name: string;
  api: string;
  ok: boolean;
  added: boolean;
  m3u8: number;
  httpLinks: number;
  searchOk: number;
  ms: number;
  skipped?: boolean;
  reason?: string;
  error?: string;
}

export type ImportStatus = 'loading' | 'testing' | 'done' | 'error' | 'cancelled';

export interface ImportJobSnapshot {
  id: string;
  url: string;
  status: ImportStatus;
  phase: string;
  total: number;
  tested: number;
  autoAdd: boolean;
  results: ImportSiteResult[];
  added: SourceConfig[];
  errors: string[];
  startedAt: number;
  finishedAt?: number;
}

export interface CreateTaskInput {  url: string;
  name?: string;
  root?: string;
  subdir?: string;
  fileName?: string;
  threads?: number;
  referer?: string;
  siteKey?: string;
  sourceName?: string;
  variantIndex?: number;
  outputFormat?: 'mp4' | 'ts';
  keepParts?: boolean;
}
/** 搜索结果卡片用的轻量媒体信息（清晰度 / 体积） */
export interface MediaMeta {
  ok: boolean;
  /** 归一化清晰度，如 1080P */
  quality: string;
  /** 原始分辨率串，如 1920x1080 */
  resolution: string;
  /** 估算体积（字节） */
  sizeBytes: number | null;
  /** 体积是否为估算值 */
  estimated: boolean;
  duration: number | null;
  segments: number;
  encrypted: boolean;
  error?: string;
}
