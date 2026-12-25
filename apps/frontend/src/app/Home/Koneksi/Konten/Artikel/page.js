'use client';

import { useState } from 'react';
import Button from '@/components/foundations/Button';
import ChevronLeft from '@/components/icons/pages/ChevronLeft';
import ChevronDown from '@/components/icons/pages/ChevronDown';
import ChevronUp from '@/components/icons/pages/ChevronUp';
import CheklistIcon from '@/components/icons/pages/CheklistIcon';
import { useContent } from '@/hooks/useDummy';

export default function FullArticlePage({ onBack }) {
  const { content, loading, error } = useContent('article-1');
  const [votes, setVotes] = useState(content?.votes ?? 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-white -mt-8">
        <div className="container-form mx-auto px-4 sm:px-6 pb-12">
          <p className="text-caption text-secondary">Memuat artikel...</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="min-h-screen bg-white -mt-8">
        <div className="container-form mx-auto px-4 sm:px-6 pb-12">
          <p className="text-caption text-error">{error || 'Artikel tidak ditemukan'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white -mt-8">
      <div className="container-form mx-auto px-4 sm:px-6 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-6 h-6 flex items-center justify-center text-primary"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={content.author.avatar}
              alt={content.author.name}
              className="w-10 h-10 rounded-full object-cover grayscale"
            />

            <span className="text-primary text-sm leading-tight">
              {content.author.name}
            </span>
          </div>

          <button className="w-9 h-9 radius-8 bg-tertiary hover:bg-secondary flex items-center justify-center transition-colors">
            <CheklistIcon className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Metadata */}
        <p className="text-caption uppercase tracking-wider text-tertiary pt-2">
          {content.category} &middot; {content.timeAgo}
        </p>

        {/* Title & Subtitle */}
        <div className="pt-2">
          <h1 className="text-s1 text-primary leading-tight">
            {content.title}
          </h1>
          <p className="text-body-base text-secondary mt-2">
            {content.subtitle}
          </p>
        </div>

        {/* Vote Buttons (di tengah garis pembatas) */}
        <div className="flex items-center gap-4 mt-6">
          <div className="flex-1 border-t border-light"></div>
          <div className="flex items-center gap-2">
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
          <div className="flex-1 border-t border-light"></div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 mt-4">
          <span className="text-sm text-primary">{votes} votes</span>
          <span className="text-sm text-secondary">{content.connections}</span>
        </div>

        {/* Article Body */}
        <article className="mt-6 space-y-4 text-body-base text-primary leading-relaxed">
          {content.body.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2 key={index} className="text-h1 text-accent pt-4">
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'ul') {
              return (
                <ul key={index} className="list-disc pl-6 space-y-2 marker:text-accent">
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }

            if (block.segments) {
              return (
                <p key={index}>
                  {block.segments.map((segment, i) =>
                    segment.link ? (
                      <a
                        key={i}
                        href="#"
                        className="text-accent underline underline-offset-2 hover:opacity-80"
                      >
                        {segment.text}
                      </a>
                    ) : (
                      <span key={i}>{segment.text}</span>
                    )
                  )}
                </p>
              );
            }

            return (
              <p
                key={index}
                className={block.variant === 'lead' ? 'text-body-lg text-primary' : undefined}
              >
                {block.text}
              </p>
            );
          })}
        </article>

        {/* Kartu Gambar Penutup (teks putih di atas gradien) */}
        <div className="relative radius-16 overflow-hidden h-56 mt-8">
          <img
            src={content.closingImage}
            alt="Laptop with code editor"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <p className="text-white text-body-sm leading-relaxed">
              {content.closingText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
