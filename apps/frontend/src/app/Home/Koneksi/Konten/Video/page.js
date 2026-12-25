'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/foundations/Button';
import ChevronLeft from '@/components/icons/pages/ChevronLeft';
import ChevronDown from '@/components/icons/pages/ChevronDown';
import ChevronUp from '@/components/icons/pages/ChevronUp';
import ShareIcon from '@/components/icons/pages/ShareIcon';
import SaveIcon from '@/components/icons/pages/SaveIcon';
import LinearMoreOptions from '@/components/icons/pages/LinearMoreOptions';
import CheklistIcon from '@/components/icons/pages/CheklistIcon';
import { useContent } from '@/hooks/useDummy';

export default function VideoArticleCard({ onReadArticle }) {
  const router = useRouter();
  const { content, loading, error } = useContent('video-1');
  const [votes, setVotes] = useState(content?.votes ?? 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-white -mt-8">
        <div className="container-content mx-auto px-4 sm:px-6 pb-12">
          <p className="text-caption text-secondary">Memuat video...</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="min-h-screen bg-white -mt-8">
        <div className="container-content mx-auto px-4 sm:px-6 pb-12">
          <p className="text-caption text-error">{error || 'Konten tidak ditemukan'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white -mt-8">
      <div className="container-content mx-auto px-4 sm:px-6 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/Home/Koneksi')}
              className="w-6 h-6 flex items-center justify-center text-primary hover:text-secondary transition-colors"
              aria-label="Kembali"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={content.author.avatar}
              alt={content.author.name}
              className="w-10 h-10 rounded-full object-cover grayscale"
            />

            <span className="text-primary text-body-sm leading-tight">
              {content.author.name}
            </span>
          </div>

          <button className="w-9 h-9 radius-8 bg-tertiary hover:bg-secondary flex items-center justify-center transition-colors">
            <CheklistIcon className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Video Player */}
      <div className="relative mx-4 radius-16 overflow-hidden bg-black aspect-video">
        <img
          src={content.thumbnail}
          alt="Video thumbnail"
          className="w-full h-full object-cover"
        />

        {/* Progress Bar & Mute */}
        <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-caption text-white font-medium bg-black/70 px-2 py-1 radius-8 whitespace-nowrap">
              {content.duration}
            </span>
            <div className="flex-1 h-6 bg-black/50 rounded-full flex items-center gap-2 pl-2 pr-1">
              <div className="flex-1 h-1.5 bg-white/25 rounded-full overflow-hidden">
                <div className="h-full bg-white/75 rounded-full" style={{ width: `${content.progress}%` }}></div>
              </div>
              <button className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 hover:bg-secondary transition-colors">
                <svg className="w-3 h-3 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <line x1="23" y1="9" x2="17" y2="15"></line>
                  <line x1="17" y1="9" x2="23" y2="15"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="px-4 pt-3">
        <p className="text-caption text-secondary">{content.publishedAt} · {content.views}</p>
      </div>

      {/* Title & Subtitle */}
      <div className="px-4 pt-2 relative">
        <h1 className="text-h1 text-primary leading-tight">
          {content.title}
        </h1>
        <p className="text-body-sm text-secondary mt-1">
          {content.subtitle}
        </p>
      </div>

      {/* Divider */}
      <div className="mx-4 mt-4 border-t border-light"></div>

      {/* Vote Buttons */}
      <div className="flex items-center justify-center gap-2 pt-4">
        <Button
          variant="outline"
          size="sm"
          radius="8"
          onClick={() => setVotes(votes + 1)}
          className="px-0!"
          aria-label="Naikkan vote"
        >
          <ChevronUp className="w-4 h-4 text-primary" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          radius="8"
          onClick={() => setVotes(votes - 1)}
          className="px-0!"
          aria-label="Turunkan vote"
        >
          <ChevronDown className="w-4 h-4 text-primary" />
        </Button>
      </div>

      {/* Stats & Actions */}
      <div className="px-4 pt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-body-sm text-primary">{votes} votes</span>
          <span className="text-body-sm text-secondary">{content.connections}</span>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="text" size="sm" radius="full" aria-label="Bagikan">
            <ShareIcon className="w-5 h-5 text-secondary" />
          </Button>
          <Button variant="text" size="sm" radius="full" aria-label="Info">
            <SaveIcon className="w-5 h-5 text-secondary" />
          </Button>
          <Button variant="text" size="sm" radius="full" aria-label="Opsi lainnya">
            <LinearMoreOptions className="w-5 h-5 text-secondary" />
          </Button>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 mt-4 border-t border-light"></div>

      {/* Article Preview */}
      <div className="px-4 pt-5 pb-4">
        <div className="space-y-3 text-body-sm text-primary leading-relaxed">
          {content.preview.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p className="font-medium text-primary">{content.previewHighlight}</p>
          <p>{content.previewBody}</p>
        </div>

        {/* Faded continuation */}
        <div className="relative mt-3">
          <p className="text-body-sm text-primary leading-relaxed">
            {content.continuation}
          </p>
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent pointer-events-none"></div>
        </div>

        {/* Read Article Button */}
        <div className="mt-6 flex justify-center">
          <Button
            variant="accent"
            size="md"
            radius="32"
            onClick={onReadArticle}
            iconRight={(
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            )}
          >
            Baca Artikel
          </Button>
        </div>
      </div>
    </div>
  </div>
  );
}
