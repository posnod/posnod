'use client';

import { useEffect, useState } from 'react';
import TanggapanIllustra from '../illustrator/tanggapan.jsx';
import SaluranIllustra from '../illustrator/saluranIllustra.jsx';
import DiscusionIcon from '@/components/icons/pages/DiscusionIcon';
import DraftIcon from '@/components/icons/pages/DraftIcon';
import ChevronRight from '@/components/icons/pages/ChevronRight';
import TopicIcon from '@/components/icons/pages/TopicIcon';
import { useMessages, useChannels } from '@/hooks/useApi';

const normalizeMessage = (item) => ({
  id: item.id,
  name: item.name ?? item.displayName ?? item.fullName ?? '',
  time: item.time ?? item.createdAt ?? item.updatedAt ?? item.timestamp ?? '',
  preview: item.preview ?? item.content ?? item.excerpt ?? item.snippet ?? '',
  avatar: item.avatar ?? item.avatarUrl ?? item.profilePicture ?? item.photo ?? '',
  hasAvatar: item.hasAvatar ?? Boolean(item.avatar ?? item.avatarUrl ?? item.profilePicture ?? item.photo),
  avatarColor: item.avatarColor ?? 'bg-pink-500',
  topic: item.topic ?? null,
});

const normalizeChannel = (item) => ({
  id: item.id,
  title: item.title ?? item.name ?? item.channelName ?? '',
  preview: item.preview ?? item.content ?? item.excerpt ?? item.snippet ?? '',
  avatars: Array.isArray(item.avatars) ? item.avatars : [],
  views: item.views ?? item.viewCount ?? 0,
  bookmarks: item.bookmarks ?? item.bookmarkCount ?? item.savedCount ?? 0,
});

export default function MessageSidebar({
  onNewMessage,
  onOpenDiscussion,
  onOpenDraft,
  onBrowseChannels,
}) {
  const { messages, loading: messagesLoading, error: messagesError } = useMessages();
  const { channels, loading: channelsLoading, error: channelsError } = useChannels();

  const tanggapanList = messages.map(normalizeMessage);
  const saluranList = channels.map(normalizeChannel);

  return (
    <aside className="w-80 max-w-full h-full bg-white border-r border-light overflow-y-auto">
      <div className="px-5 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-h6 text-primary">Pesan</h2>
          <button className="w-8 h-8 flex items-center justify-center text-secondary hover:bg-secondary radius-32 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        <button
          onClick={onNewMessage}
          className="mt-4 w-full btn btn-fill btn-md radius-32"
        >
          Pesan baru
        </button>

        <div className="mt-4 space-y-3">
          <button
            onClick={onOpenDiscussion}
            className="w-full flex items-center justify-between px-4 py-3 radius-16 border border-light hover:bg-secondary transition-colors"
          >
            <span className="flex items-center gap-3 text-body-sm font-medium text-primary">
              <DiscusionIcon className="w-5 h-5 text-secondary" />
              Diskusi
            </span>
            <ChevronRight className="w-4 h-4 text-tertiary" />
          </button>

          <button
            onClick={onOpenDraft}
            className="w-full flex items-center justify-between px-4 py-3 radius-16 border border-light hover:bg-secondary transition-colors"
          >
            <span className="flex items-center gap-3 text-body-sm font-medium text-primary">
              <DraftIcon className="w-5 h-5 text-secondary" />
              Draft
            </span>
            <ChevronRight className="w-4 h-4 text-tertiary" />
          </button>
        </div>

        {/* Section Tanggapan */}
        <div className="mt-7">
          <h3 className="text-caption text-primary">Tanggapan</h3>
          <div className="mt-3 space-y-1">
            {messagesLoading ? (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <p className="text-caption text-secondary">Memuat tanggapan...</p>
              </div>
            ) : messagesError ? (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <div className="relative w-16 h-16">
                  <TanggapanIllustra />
                </div>
                <p className="mt-4 text-body-sm text-primary">
                  Belum ada tanggapan
                </p>
                <p className="mt-1 text-caption text-secondary leading-relaxed">
                  Tanggapan pesan dari profesional akan ditampilkan di sini.
                </p>
              </div>
            ) : tanggapanList.length > 0 ? (
              tanggapanList.map((item) => (
                <button
                  key={item.id}
                  className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left hover:bg-gray-50"
                >
                  {item.hasAvatar ? (
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full text-primary bg-secondary">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-body-sm font-semibold text-secondary ${item.avatarColor || 'bg-pink-500'}`}
                    >
                      {item.avatar}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-body-sm text-primary">
                        {item.name}
                      </p>
                      <ChevronRight className="w-3 h-3 text-tertiary" />
                      {item.topic && <TopicIcon topic={item.topic} className="ml-2" />}
                      <span className="text-caption text-tertiary">· {item.time}</span>
                    </div>
                    <p className="mt-0.5 truncate text-caption text-secondary">
                      {item.preview}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <div className="relative w-16 h-16">
                  <TanggapanIllustra />
                </div>
                <p className="mt-4 text-body-sm text-primary">
                  Belum ada tanggapan
                </p>
                <p className="mt-1 text-caption text-secondary leading-relaxed">
                  Tanggapan pesan dari profesional akan ditampilkan di sini.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Section Saluran */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h3 className="text-caption text-primary">Saluran</h3>
            <button className="w-7 h-7 flex items-center justify-center text-secondary hover:bg-secondary radius-32 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          <div className="mt-3 space-y-1">
            {channelsLoading ? (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <p className="text-caption text-secondary">Memuat saluran...</p>
              </div>
            ) : channelsError ? (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <div className="relative w-16 h-16">
                  <SaluranIllustra />
                </div>
                <p className="mt-4 text-body-sm text-primary">
                  Belum bergabung saluran
                </p>
                <p className="mt-1 text-caption text-secondary">
                  Telusuri saluran yang Anda minati.
                </p>
              </div>
            ) : saluranList.length > 0 ? (
              saluranList.map((item) => (
                <button
                  key={item.id}
                  className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left hover:bg-gray-50"
                >
                  <div className="flex flex-col items-start gap-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {item.avatars.map((avatar, idx) => (
                          <div
                            key={idx}
                            className="h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-white bg-secondary"
                          >
                            <img
                              src={avatar}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      <span className="text-caption text-secondary">+{item.views}</span>
                    </div>
                    <p className="mt-1 truncate text-body-sm text-primary">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-caption text-secondary">
                      {item.preview}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <div className="mt-6 flex flex-col items-center text-center px-4">
                <div className="relative w-16 h-16">
                  <SaluranIllustra />
                </div>
                <p className="mt-4 text-body-sm text-primary">
                  Belum bergabung saluran
                </p>
                <p className="mt-1 text-caption text-secondary">
                  Telusuri saluran yang Anda minati.
                </p>
                <button
                  onClick={onBrowseChannels}
                  className="mt-4 px-5 py-2 radius-32 bg-secondary hover:bg-tertiary text-primary transition-colors"
                >
                  Telusuri saluran
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <button
            onClick={onBrowseChannels}
            className="btn btn-ghost btn-md radius-32"
          >
            Telusuri Saluran
          </button>
        </div>
      </div>
    </aside>
  );
}
