import type { DashboardSection } from '../panels/sections';
import type { DashboardV2, WindowKey } from '../types/dashboard-v2';
import type { Theme } from '../theme/theme';

export interface AppState {
  data: DashboardV2 | null;
  window: WindowKey;
  theme: Theme;
  versionFilter: string;
  expandedPanelId: string | null;
  collapsedSections: Set<DashboardSection>;
  loading: boolean;
  error: string | null;
}

export function createInitialState(theme: Theme): AppState {
  return {
    data: null,
    window: '90d',
    theme,
    versionFilter: 'all',
    expandedPanelId: null,
    collapsedSections: new Set(),
    loading: true,
    error: null,
  };
}
