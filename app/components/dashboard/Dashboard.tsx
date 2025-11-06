// /app/components/dashboard/Dashboard.tsx
'use client';
import React from 'react';
import Sidebar from '@/app/components/layout/Sidebar';
import Topbar from '@/app/components/layout/Topbar';
import SummaryCards from './SummaryCards';
import UsagePanels from './UsagePanels';
import { useDashboard } from '@/app/hooks/useDashboard';

export default function DashboardPage({ token }: { token?: string }) {
  const { data, loading } = useDashboard(token);

  const cards = data?.summary ?? [
    { id: 'subAccounts', title: 'Sub Accounts', value: '—' },
    { id: 'totalSims', title: 'Total SIMs', value: '—', subLabel: '' },
    { id: 'dataUsage', title: 'Data usage', value: '—' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar is fixed, Topbar is fixed; content must be offset */}
      <Sidebar />
      <Topbar />

      {/* Content area: on md+ add left margin equal to sidebar width (w-64),
          and add top padding equal to topbar height (h-16) */}
      <main className="md:ml-64 pt-20 px-8 pb-12">
        <div className="text-3xl font-semibold mb-2">Dashboard</div>
        <div className="border-b border-gray-200 mb-6" />

        {loading ? (
          <div>Loading...</div>
        ) : (
          <>
            <div className="mb-6">
              <div className="text-xl font-medium mb-4">My Account</div>
              <SummaryCards cards={cards} />
            </div>

            <UsagePanels />
          </>
        )}
      </main>
    </div>
  );
}
