export type WindowKey = '7d' | '90d' | '1y';
export type PanelGroup =
  | 'overview'
  | 'deployments'
  | 'versions'
  | 'auth'
  | 'integrations'
  | 'features'
  | 'indexing'
  | 'storage'
  | 'system'
  | 'counts';

export interface VersionTrain {
  key: string;
  label: string;
  count: number;
}

export interface TimeBucket {
  key: string;
  label: string;
  start: string;
  end: string;
}

export interface RangeBucket {
  label: string;
  min?: number;
  max?: number;
}

export interface RangeDefinition {
  unit: string;
  buckets: RangeBucket[];
}

export interface ColumnarBreakdown {
  labels: string[];
  values: number[];
}

export interface FlagBreakdown {
  labels: string[];
  values: number[];
  enabled_pct: number[];
}

export interface CountStat {
  avg: number;
  p50: number;
  p90: number;
}

export interface WindowPanels {
  countries: ColumnarBreakdown;
  os: ColumnarBreakdown;
  arch: ColumnarBreakdown;
  /** Omitted when the builder has no host_platform data. */
  host_platform?: ColumnarBreakdown;
  auth: FlagBreakdown;
  integrations: FlagBreakdown;
  features: FlagBreakdown;
  /** Patch-level versions over time. Not sliced per train (filtered on the client). */
  versions: {
    labels: string[];
    series: number[][]; // [versionIndex][bucketIndex]
  };
  /** Minor-line rollup (v2.0.x stable). Not sliced per train (filtered on the client). */
  version_trains_ts?: {
    labels: string[];
    keys?: string[];
    series: number[][];
  };
  timeseries: {
    active_installations: number[];
    mean_total_files?: number[];
    median_total_files?: number[];
    mean_total_dirs?: number[];
    median_total_dirs?: number[];
    avg_quick_scan_seconds: number[];
    avg_full_scan_seconds: number[];
    mean_users?: number[];
    median_users?: number[];
    mean_shares?: number[];
    median_shares?: number[];
    mean_access_rules?: number[];
    median_access_rules?: number[];
    avg_sources_indexed?: number[];
    avg_main_db_bytes: number[];
    avg_index_db_bytes: number[];
    /** Global channel mix; only present on the "All" slice (empty under a train filter). */
    stable_share_pct: number[];
    beta_share_pct: number[];
  };
  ranges: Record<string, number[]>;
  counts: Record<string, CountStat>;
}

/** Panels for one train (version key such as v2.1.x-beta), built from the same queries as "All". */
export type SlicePanels = Omit<WindowPanels, 'versions' | 'version_trains_ts'>;

export interface TrainSlice {
  summary: {
    unique_installations: number;
    total_snapshots: number;
  };
  panels: SlicePanels;
}

export interface WindowData {
  start: string;
  end: string;
  bucket_granularity: 'day' | 'week' | 'month';
  bucket_count: number;
  buckets: TimeBucket[];
  summary: {
    unique_installations: number;
    total_snapshots: number;
    most_common_version?: string;
    /** "All" first, then the top trains that have a by_train slice. */
    version_trains: VersionTrain[];
  };
  panels: WindowPanels;
  /** Keyed by train key (e.g. "v2.1.x-beta"). Only top trains are present. */
  by_train: Record<string, TrainSlice>;
}

export interface DashboardV2 {
  schema_version: 'dashboard-v2';
  generated_at: string;
  data_through: string;
  app: string;
  range_definitions: Record<string, RangeDefinition>;
  windows: Record<WindowKey, WindowData>;
}

export interface DashboardConfig {
  dataUrl: string;
}
