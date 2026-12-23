'use client';

import { usePathname } from 'next/navigation';
import { Layout } from "@/components/layouts/Layout";
import Navbar from '@/components/layouts/header/parts/center/Navbar';
import HeaderLeft from '@/components/layouts/header/parts/left/Content'
import HeaderRight from '@/components/layouts/header/parts/right/Profesional';
import LinearMenuCompact from '@/components/icons/pages/LinearMenuCompact';

const menuItems = [
  { label: 'Koneksi', href: '/Home/Koneksi', rightLabel: 'Koneksi Profesional' },
  { label: 'Topik', href: '/Home/Topik', rightLabel: 'Profesional Teratas' },
  { label: 'Private Mode', href: '/Private', rightLabel: 'Profesional Terkoneksi' },
  { label: 'Pesan', href: '/Message', rightLabel: 'Pesan' },
];

const searchMenuItem = { label: 'Pencarian', href: '/Search', rightLabel: 'Mulai Dari Topik' };

export default function HeaderTemplate({ size = "sm", left, center, right, className }) {
  const pathname = usePathname();
  const matchedItem = menuItems.find(m => pathname?.startsWith(m.href)) ?? menuItems[0];
  const isSearch = pathname?.startsWith('/Search');
  const isPrivate = pathname?.startsWith('/Private');
  const isMessage = pathname?.startsWith('/Message');
  const isHome = pathname?.startsWith('/Home');
  const selectedItem = isSearch ? searchMenuItem : matchedItem;
  const dropdownItems = menuItems.filter((m) => m.href !== '/Private' && !(isHome && m.href === '/Message'));

  return (
    <header className={`w-full bg-transparent ${className || ''}`}>
      <Layout size={size}>
        <div className="header-row">
          <div className="header-left pl-16">
            {left ?? (
              isMessage ? (
                <h1 className="text-h4 text-primary">Pesan</h1>
              ) : (
                <HeaderLeft
                  selectedItem={selectedItem}
                  onSelect={() => {}}
                  menuItems={dropdownItems}
                  isSearch={isSearch}
                  hideDropdown={isPrivate}
                  searchLabel="Pencarian"
                />
              )
            )}
          </div>
          <div className="header-center">
            {center ?? <Navbar />}
          </div>
          <div className="header-right pr-72">
            {right ?? <HeaderRight label={selectedItem.rightLabel} icon={isMessage ? LinearMenuCompact : null} />}
          </div>
        </div>
      </Layout>
    </header>
  );
}
