// /app/components/dashboard/UsagePanels.tsx
'use client';
import React from 'react';

export default function UsagePanels() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <div className="bg-white rounded-lg p-6 h-64 border flex flex-col">
        <div className="text-lg font-medium">Data usage</div>
        <div className="flex-1 flex items-center justify-center text-gray-400">No Data Found</div>
      </div>
      <div className="bg-white rounded-lg p-6 h-64 border flex flex-col">
        <div className="text-lg font-medium">SMS usage</div>
        <div className="flex-1 flex items-center justify-center text-gray-400">No Data Found</div>
      </div>
    </div>
  );
}
