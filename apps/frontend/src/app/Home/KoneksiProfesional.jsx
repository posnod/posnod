'use client';

import React from 'react';
import BoldConnected18 from '@icons/pages/BoldConnected18';
import FooterLinks from "@/app/FooterPage/Footer";
import { useProfessionalsByTopic } from "@/hooks/useDummy";

export default function KoneksiProfesional({ topicId }) {
  const { professionals, loading, error } = useProfessionalsByTopic(topicId);

  return (
    <div className="hidden lg:block w-90 ml-34 mr-2">
      <div className="space-y-5">
        {loading && <p className="text-caption text-secondary">Memuat profesional...</p>}
        {error && <p className="text-caption text-error">{error}</p>}
        {!loading && !error && professionals.map((conn, index) => (
          <div key={conn.id || index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={conn.avatarUrl || conn.avatar || 'https://i.pravatar.cc/40?img=1'}
                alt={conn.displayName || conn.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-body-sm font-medium text-primary">{conn.displayName || conn.name}</p>
                <div className="flex items-center gap-1 text-caption text-secondary">
                  <span>{conn.username ? `@${conn.username}` : '@username'}</span>
                  <span>{conn.expertise?.[0] || conn.category || ''}</span>
                </div>
              </div>
            </div>
            <button
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                conn.isFollowing
                  ? 'bg-tertiary hover:bg-secondary'
                  : 'bg-secondary hover:bg-tertiary'
              }`}
            >
              <BoldConnected18 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
      <FooterLinks />
    </div>
  );
}
