// /app/hooks/useDashboard.ts
'use client';

import { useEffect, useState } from 'react';
import type { DashboardResponse } from '@/app/lib/types';
import { fetchDashboardSummary } from '@/app/lib/api';

export function useDashboard(token?: string) {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchDashboardSummary(token)
      .then((d) => {
        if (!mounted) return;
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError((err as Error).message);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  return { data, loading, error };
}
