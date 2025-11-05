// src/services/reports.ts
export type Snapshot = {
  snapshotDate: string; // 'YYYY-MM-DD'
  summary: any;
  insights: any;
  byWarehouse: Array<{ warehouse: string; stuckCount: number; avgAgeHrs: number; failureRatePct: number }>;
};

const API_BASE =
  import.meta.env.VITE_API_BASE ??
  "https://ax37hcnoga.execute-api.us-east-1.amazonaws.com/prod";

export async function saveSnapshotAPI(payload: Snapshot) {
  const res = await fetch(`${API_BASE}/reports`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function loadRecentAPI(days = 7): Promise<Snapshot[]> {
  const res = await fetch(`${API_BASE}/reports/recent?days=${days}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
