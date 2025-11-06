// /app/components/dashboard/SummaryCards.tsx
import React from 'react';
import type { SummaryCard } from '@/app/lib/types';

export default function SummaryCards({ cards }: { cards: SummaryCard[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((c) => (
        <div key={c.id} className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="text-gray-500 text-sm">{c.title}</div>
          <div className="text-2xl font-semibold mt-2">{c.value}</div>
          {c.subLabel && <div className="text-sm text-gray-400 mt-2">{c.subLabel}</div>}
        </div>
      ))}
    </div>
  );
}
