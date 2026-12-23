'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import PosnodIcon from '@/components/icons/brand/PosnodIcon';
import LinearHome from '@/components/icons/system/LinearHome';
import BoldHome from '@/components/icons/system/BoldHome';
import LinearSearch from '@/components/icons/system/LinearSearch';
import BoldSearch from '@/components/icons/system/BoldSearch';
import LinearAddToPro from '@/components/icons/pages/LinearAddToPro';
import LinearMessage from '@/components/icons/system/LinearMessage';
import BoldMessage from '@/components/icons/system/BoldMessage';
import LinearPrivate from '@/components/icons/system/LinearPrivate';
import BoldPrivate from '@/components/icons/system/BoldPrivate';
import LinearMenuCompact from '@/components/icons/pages/LinearMenuCompact';

const navItems = [
  { key: 'home', href: '/Home/Koneksi', linear: LinearHome, bold: BoldHome, baseClass: '' },
  { key: 'search', href: '/Search', linear: LinearSearch, bold: BoldSearch, baseClass: '' },
  { key: 'add', href: '/add', linear: LinearAddToPro, bold: null, baseClass: 'border border-medium' },
  { key: 'message', href: '/Message', linear: LinearMessage, bold: BoldMessage, baseClass: '' },
  { key: 'private', href: '/Private', linear: LinearPrivate, bold: BoldPrivate, baseClass: '' },
];

export default function Sidebar({ className }) {
  const router = useRouter();
  const pathname = usePathname();
  const activeKey = navItems.find((item) => pathname?.startsWith(item.href))?.key ?? 'home';

  return (
    <div className={`fixed left-0 top-2 h-screen w-16 bg-white border-r border-gray-100 flex flex-col items-center py-4 z-50 ${className || ''}`}>
      <div className="mb-12 -mt-2">
        <PosnodIcon className="w-5 h-5" />
      </div>

      <nav className="flex-1 flex flex-col items-center gap-3 mt-28">
        {navItems.map((item) => {
          const isActive = activeKey === item.key;
          const Icon = isActive && item.bold ? item.bold : item.linear;
          const onClick = () => {
            router.push(item.href);
          };
          return (
            <button
              key={item.key}
              onClick={onClick}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                item.baseClass
              } ${isActive ? 'bg-gray-100' : ''}`}
            >
              <Icon className="w-3 h-3" />
            </button>
          );
        })}
      </nav>

      <div className="mb-4">
        <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors">
          <LinearMenuCompact className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}