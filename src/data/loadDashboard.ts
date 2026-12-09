import type { DashboardV2 } from '../types/dashboard-v2';

// Schema-generic proxy route; v2 has no v1 fallback.
export const DATA_URL = 'https://api.filebrowserquantum.com/v2/dashboard/latest.json';

export async function loadDashboard(): Promise<DashboardV2> {
  const res = await fetch(DATA_URL);
  if (!res.ok) {
    throw new Error(`Failed to load dashboard data (HTTP ${res.status})`);
  }
  return res.json() as Promise<DashboardV2>;
}
