// /app/lib/menu.ts
export type MenuItem = {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  children?: MenuItem[];
};

export const MENU_CONFIG: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'chart', path: '/dashboard' },
  { id: 'sims', label: 'SIMs', icon: 'sim', 
    children: [
      { id: 'sims-active', label: 'Active SIMs', path: '/sims/active' },
      { id: 'sims-requests', label: 'SIM Requests', path: '/sims/requests' },
      
    ],
  },
   
  {
    id: 'catalog',
    label: 'Catalog',
    icon: 'catalog',
    children: [
      { id: 'plans', label: 'Plans', path: '/catalog/plans' },
      { id: 'packages', label: 'Packages', path: '/catalog/packages' },
    ],
  },
  { id: 'subAccounts', label: 'My Sub-Accounts', icon: 'users', path: '/sub-accounts' },
  {
    id: 'providers',
    label: 'Providers',
    icon: 'network',
    children: [{ id: 'providerList', label: 'Provider List', path: '/providers/list' }],
  },
  { id: 'rates', label: 'Rates & Fees', icon: 'rates', path: '/rates' },
  { id: 'events', label: 'Events', icon: 'events', path: '/events' },
  { id: 'reports', label: 'Reports', icon: 'reports', path: '/reports' },
  { id: 'rules', label: 'Rules & Notifications', icon: 'rules', children: [] },
  { id: 'billing', label: 'Billing & Invoices', icon: 'billing', path: '/billing' },
  { id: 'settings', label: 'Settings', icon: 'settings', path: '/settings' },
];
