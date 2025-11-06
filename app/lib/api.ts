// /app/lib/api.ts

import type { DashboardResponse } from './types';

// Define your API base URL (you can set it in .env as NEXT_PUBLIC_API_BASE)
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '/api';


function getAuthHeaders(token?: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {};
}


async function jsonFetch<T>(url: string, token?: string): Promise<T> {
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...getAuthHeaders(token),
  };

  const res = await fetch(url, { headers });

  if (!res.ok) {
    throw new Error(`Fetch error: ${res.status} ${res.statusText}`);
  }

  return (await res.json()) as T;
}

/**
 * BACKEND INTEGRATION POINT:
 * Replace this mock call with your actual backend endpoint once ready.
 * Endpoint: GET /dashboard/summary
 */
export async function fetchDashboardSummary(token?: string): Promise<DashboardResponse> {
  try {
    
    return await jsonFetch<DashboardResponse>(`${API_BASE}/dashboard/summary`, token);
  } catch (err) {
    
    console.warn('Using mock dashboard data:', err);

    return {
      summary: [
        { id: 'subAccounts', title: 'Sub Accounts', value: 9 },
        {
          id: 'totalSims',
          title: 'Total SIMs',
          value: 6748,
          subLabel: 'Activated 4,595 | Suspended 2,153',
        },
        { id: 'dataUsage', title: 'Data usage', value: '0 MB' },
        { id: 'smsUsage', title: 'SMS usage', value: 0 },
        { id: 'voiceUsage', title: 'Voice Usage', value: '00:00:00' },
      ],
      totalSims: 6748,
      activated: 4595,
      suspended: 2153,
    };
  }
}
