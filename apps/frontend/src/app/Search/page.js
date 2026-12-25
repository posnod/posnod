'use client';

import React, { useState, useEffect } from 'react';
import BoldConnect18 from '@icons/pages/BoldConnect18';
import BoldConnected18 from '@icons/pages/BoldConnected18';
import LinearSearch from '@icons/system/LinearSearch';
import MulaiDariTopik from "@/app/Search/MulaiDariTopik";
import { useUnits, useTopics } from "@/hooks/useDummy";

export default function SaranProfesional() {
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const { units, loading, error } = useUnits({ type: 'professional' });
  const { topics, loading: topicsLoading } = useTopics();

  useEffect(() => {
    if (topics.length > 0 && !selectedTopicId) {
      setSelectedTopicId(topics[0].id);
    }
  }, [topics, selectedTopicId]);

  const professionals = (units || []).map((unit) => ({
    name: unit.owner?.displayName || unit.name,
    username: unit.owner?.username ? `@${unit.owner.username}` : '@username',
    tag: unit.topics?.[0]?.name || 'Riset',
    description: unit.description || '',
    unit: String(unit.postCount || 0),
    konten: String(unit.postCount || 0),
    hubungan: String(unit.followerCount || 0),
    avatar: unit.owner?.avatarUrl || 'https://i.pravatar.cc/150?img=11',
    isConnected: false,
  }));

  return (
    <div className="min-h-screen bg-white page-p-hero pt-4">
      <div className="container-default">
        <div className="flex gap-lg">
          {/* Main Content */}
          <div className="flex-1 container-content pl-20">
            {/* Kolom Pencarian */}
            <div className="relative mb-8">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LinearSearch className="w-5 h-5 text-tertiary" />
              </div>
              <input
                type="text"
                placeholder="Cari"
                className="w-full pl-11 pr-4 py-3 bg-secondary rounded-2xl text-body-sm outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-tertiary"
              />
            </div>

            {/* List Profesional */}
            <div className="flex flex-col">
              {loading && <p className="text-caption text-secondary">Memuat...</p>}
              {error && <p className="text-caption text-error">{error}</p>}
              {professionals.map((prof, index) => (
                <React.Fragment key={prof.username || prof.name || index}>
                  <div
                    className={`flex gap-4 py-6 ${index !== professionals.length - 1 ? 'border-b' : ''}`}
                  >
                    {/* Avatar */}
                    <img
                      src={prof.avatar}
                      alt={prof.name}
                      className="w-12 h-12 radius-32 object-cover shrink-0"
                    />

                    {/* Konten Teks */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        {/* Info Kiri (Nama, Username, Deskripsi, Statistik) */}
                        <div>
                          <h3 className="text-body-sm text-primary leading-tight">
                            {prof.name}
                          </h3>

                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-caption text-tertiary">
                              {prof.username}
                            </span>

                            {/* Tag Riset */}
                            <span className="text-caption" style={{ color: '#00A389' }}>
                              {prof.tag}
                            </span>
                          </div>

                          <p className="text-body-sm text-secondary mt-2 leading-snug pr-8">
                            {prof.description}
                          </p>

                          <div className="flex items-center gap-3 mt-3 text-caption text-secondary">
                            <span>
                              <strong className="text-primary">{prof.unit}</strong> Unit
                            </span>
                            <span>
                              <strong className="text-primary">{prof.konten}</strong> Konten
                            </span>
                            <span>
                              <strong className="text-primary">{prof.hubungan}</strong> Hubungan
                            </span>
                          </div>
                        </div>

                        {/* Tombol Aksi Kanan */}
                        <button
                          className={`mt-1 shrink-0 flex h-9 w-11 items-center justify-center radius-32 transition-colors ${
                            prof.isConnected
                              ? 'bg-secondary text-tertiary hover:bg-tertiary'
                              : 'bg-primary text-white hover:bg-primary'
                          }`}
                        >
                          {prof.isConnected ? (
                            <BoldConnected18 className="w-4 h-4" />
                          ) : (
                            <BoldConnect18 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Connections Sidebar */}
          <MulaiDariTopik selectedTopic={selectedTopicId} />
        </div>
      </div>
    </div>
  );
}