'use client';

import React from 'react';
import BoldConnect18 from '@icons/pages/BoldConnect18';
import BoldConnected18 from '@icons/pages/BoldConnected18';
import Button from '@/components/foundations/Button';
import FooterLinks from "@/app/FooterPage/Footer";
import { useProfessionalsByTopic } from "@/hooks/useDummy";

export default function TopikProfesional({ selectedTopic }) {
  const { professionals, loading, error } = useProfessionalsByTopic(selectedTopic);

  return (
    <div className="hidden lg:block w-80 ml-44 mr-10">
      <div className="flex flex-col gap-6">
        {loading && <p className="text-caption text-secondary">Memuat profesional...</p>}
        {error && <p className="text-caption text-error">{error}</p>}
        {!loading && !error && professionals.map((prof, index) => (
          <div key={prof.id || index} className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <img
                src={prof.avatarUrl || prof.avatar || 'https://i.pravatar.cc/40?img=1'}
                alt={prof.displayName || prof.name}
                className="w-10 h-10 rounded-full object-cover mt-0.5"
              />
              <div className="flex flex-col">
                <span className="text-body-sm text-primary">
                  {prof.displayName || prof.name}
                </span> 
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-caption text-tertiary">{prof.username ? `@${prof.username}` : '@username'}</span>
                  <span className="text-caption font-medium text-[#00A389]">{prof.expertise?.[0] || prof.tag || ''}</span>
                </div>
                <p className="text-caption text-tertiary mt-1">
                  <span className="text-primary">{prof.followerCount || prof.connections || '0'}</span> Hubungan{' '}
                  <span className="text-primary ml-1">{prof.postCount || prof.votes || '0'}</span> Votes
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant={prof.isFollowing ? 'ghost' : 'fill'}
              radius="16"
              className={`h-8 w-10 shrink-0 p-0 ${
                prof.isFollowing ? 'text-tertiary hover:bg-tertiary' : 'text-white'
              }`}
            >
              {prof.isFollowing ? (
                <BoldConnected18 className="w-4 h-4" />
              ) : (
                <BoldConnect18 className="w-4 h-4" />
              )}
            </Button>
          </div>
        ))}
      </div>
      <FooterLinks />
    </div>
  );
}