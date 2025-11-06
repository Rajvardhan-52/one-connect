// /app/lib/types.ts
export type SummaryCard = {
  id: string;
  title: string;
  value: string | number;
  subLabel?: string;
  delta?: string;
};

export type DashboardResponse = {
  summary: SummaryCard[];
  totalSims: number;
  activated: number;
  suspended: number;
};
