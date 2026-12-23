'use client';

import { useState } from 'react';
import UserList from './ProfesionalTerkoneksi';

export default function TabContentPage() {
  const [activeTab, setActiveTab] = useState('riwayat');

  const tabs = [
    { id: 'riwayat', label: 'Riwayat' },
    { id: 'disimpan', label: 'Disimpan' },
    { id: 'unit-pribadi', label: 'Unit pribadi' },
  ];

  return (
    <div className="min-h-screen bg-white page-p-hero -mt-2">
      <div className="container-default">
        <div className="flex gap-lg">
          <div className="flex-1 container-content pl-20">
            {/* Tab Navigation */}
            <div className="flex gap-5 border-b border-light">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 text-center text-body-sm font-medium transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-b-2 border-dark text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content Area */}
            <div className="mt-6">
              {/* Riwayat */}
              {activeTab === 'riwayat' && (
                <div>
                  {/* Konten Riwayat akan ditambahkan di sini */}
                </div>
              )}

              {/* Disimpan */}
              {activeTab === 'disimpan' && (
                <div>
                  {/* Konten Disimpan akan ditambahkan di sini */}
                </div>
              )}

              {/* Unit Pribadi */}
              {activeTab === 'unit-pribadi' && (
                <div>
                  {/* Konten Unit Pribadi akan ditambahkan di sini */}
                </div>
              )}
            </div>
          </div>

          <UserList />
        </div>
      </div>
    </div>
  );
}