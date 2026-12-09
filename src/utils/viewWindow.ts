import type { DashboardV2, WindowData, WindowKey } from '../types/dashboard-v2';

/**
 * The window to render for the current version filter.
 *
 * "all" returns the top-level window (every installation). A train key returns the
 * window with that train's slice merged over the "All" panels, so every existing panel
 * renders the selected train without knowing about slices.
 */
export function viewWindow(data: DashboardV2, windowKey: WindowKey, versionFilter: string): WindowData {
  const base = data.windows[windowKey];
  if (versionFilter === 'all') return base;

  const slice = base.by_train?.[versionFilter];
  if (!slice) return base;

  return {
    ...base,
    summary: {
      ...base.summary,
      unique_installations: slice.summary.unique_installations,
      total_snapshots: slice.summary.total_snapshots,
    },
    panels: {
      ...base.panels,
      ...slice.panels,
      // Stable/beta is a channel split across all installations. Under a train filter
      // each train is already one channel, so the split is hidden rather than shown as 100%.
      timeseries: { ...slice.panels.timeseries, stable_share_pct: [], beta_share_pct: [] },
    },
  };
}
