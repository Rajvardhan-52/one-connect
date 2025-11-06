
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MENU_CONFIG, type MenuItem } from '@/app/lib/menu';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// simple icon map (adjust to your ICON_MAP if you have one)
import { FaHome, FaUsers, FaBell, FaBoxOpen, FaNetworkWired, FaFileInvoice } from 'react-icons/fa';
import { MdSimCard, MdRuleFolder, MdEventAvailable } from 'react-icons/md';
import { HiMiniSignal, HiOutlineDocumentMagnifyingGlass } from 'react-icons/hi2';
import { IoDocumentTextOutline, IoSettingsOutline } from 'react-icons/io5';
import { RiMenuUnfold2Line,RiMenuUnfoldLine } from "react-icons/ri";


const ICON_MAP: Record<string, React.ReactNode> = {
  chart: <FaHome className="w-6 h-6" />,
  sim: <MdSimCard className="w-6 h-6" />,
  catalog: <FaBoxOpen className="w-6 h-6" />,
  users: <FaUsers className="w-6 h-6" />,
  network: <FaNetworkWired className="w-6 h-6" />,
  rates: <HiMiniSignal className="w-6 h-6" />,
  events: <MdEventAvailable className="w-6 h-6" />,
  reports: <IoDocumentTextOutline className="w-6 h-6" />,
  rules: <MdRuleFolder className="w-6 h-6" />,
  billing: <FaFileInvoice className="w-6 h-6" />,
  notifications: <FaBell className="w-6 h-6" />,
  settings: <IoSettingsOutline className="w-6 h-6" />,
};

function Icon({ name }: { name?: string }) {
  return ICON_MAP[name || ''] || <span className="w-6 h-6 inline-block" />;
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-15 bottom-0 bg-black text-white z-40 transition-all duration-200
        ${collapsed ? 'w-18' : 'w-66'}`}
      style={{ overflow: 'visible' }}
    >
      {/* Top toggle area (always present) */}
      <div className="flex items-center justify-end mr-5 h-16  border-b border-black/20">
        <button
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed((s) => !s)}
          className="p-2 rounded-md hover:bg-white/5 transition"
        >
          {collapsed ? <RiMenuUnfold2Line className="text-white w-6 h-6" /> : <RiMenuUnfoldLine className="text-white w-5 h-5" />}
        </button>
      </div>

     
{/* Menu */}
<nav
  className={`pt-1 transition-all duration-200 ${
    collapsed ? 'space-y-0' : 'space-y-0 px-3'
  }`}
>
  {MENU_CONFIG.map((item, index) => (
    <div
      key={item.id}
      className={`${collapsed && index !== 0 ? '-mt-[20px]' : ''}`}
    >
      <SidebarItem item={item} collapsed={collapsed} />
    </div>
  ))}
</nav>


      {/* Footer avatar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white opacity-90">N</div>
      </div>
    </aside>
  );
}

function SidebarItem({ item, collapsed }: { item: MenuItem; collapsed: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const children = item.children && item.children.length ? item.children : undefined;
  const hasChildren = !!(children && children.length);

  const parentPathActive = !hasChildren && item.path && pathname?.startsWith(item.path);
  const shouldOpenBecauseRoute = !!children && children.some((c) => c.path && pathname?.startsWith(c.path));
  const isOpen = open || shouldOpenBecauseRoute;
  const anyChildSelected = children?.some((c) => c.path && pathname?.startsWith(c.path)) ?? false;

  // COLLAPSED UI: icon-only column
  if (collapsed) {
    const collapsedActive = parentPathActive || anyChildSelected;
    return (
      <div className="flex items-center justify-center">
        <div
          title={item.label}
          onClick={() => (hasChildren ? setOpen((s) => !s) : undefined)}
          className={`flex items-center justify-center w-12 h-12 my-2 rounded-lg transition
            ${collapsedActive ? 'bg-[#a3f39f] text-black' : 'hover:bg-white/5'}
            cursor-pointer`}
        >
          {item.path && !hasChildren ? (
            <Link href={item.path} className="flex items-center justify-center w-full h-full">
              <Icon name={item.icon} />
            </Link>
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <Icon name={item.icon} />
            </div>
          )}
        </div>

        {/* Collapsed dropdown preview (floating) */}
        {hasChildren && isOpen && (
          <div className="absolute left-20 mt-2 flex flex-col gap-1">
            {children!.map((c) => {
              const isChildSelected = c.path && pathname?.startsWith(c.path);
              return (
                <Link key={c.id} href={c.path || '#'} className="block">
                  <div
                    className={`w-40 px-3 py-2 rounded-md text-left transition ${isChildSelected ? 'bg-[#a3f39f] text-black' : 'bg-white/5 hover:bg-gray-800'}`}
                  >
                    {c.label}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // EXPANDED UI: icon + label
  return (
    <div>
      <div
        role={hasChildren ? 'button' : undefined}
        onClick={() => (hasChildren ? setOpen((s) => !s) : undefined)}
      className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-colors cursor-pointer select-none
  ${
    hasChildren
      ? isOpen
        ? 'bg-gray-800 text-white'
        : 'bg-transparent text-white'
      : parentPathActive
      ? 'bg-[#a3f39f] text-black'
      : 'bg-transparent text-white hover:bg-gray-600'
  }`}
      >
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 flex items-center justify-center">
            <Icon name={item.icon} />
          </div>
          {item.path && !hasChildren ? (
            <Link href={item.path} className="text-base">
              {item.label}
            </Link>
          ) : (
            <span className="text-base">{item.label}</span>
          )}
        </div>

        {hasChildren && <div className="text-sm">{isOpen ? '▴' : '▾'}</div>}
      </div>

      {hasChildren && isOpen && (
        <div className="ml-8 mt-1 space-y-1">
          {children!.map((c) => {
            const childSelected = c.path && pathname?.startsWith(c.path);
            return (
              <div
                key={c.id}
                className={`rounded px-3 py-1.5 transition cursor-pointer ${
  childSelected
    ? 'bg-[#a3f39f] text-black'
    : 'bg-transparent text-white hover:bg-gray-600'
}`}
              >
                {c.path ? <Link href={c.path}>{c.label}</Link> : <span>{c.label}</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
