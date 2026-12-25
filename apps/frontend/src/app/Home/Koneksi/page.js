'use client';

import React, { useState, useEffect } from "react";
import KoneksiProfesional from "@/app/Home/KoneksiProfesional";
import BoldConnected18 from "@icons/pages/BoldConnected18";
import LinearMoreOptions from "@icons/pages/LinearMoreOptions";
import NoteIcon from "@icons/pages/NoteIcon";
import PlayIcon from "@icons/pages/PlayIcon";
import SaveIcon from "@icons/pages/SaveIcon";
import ShareIcon from "@icons/pages/ShareIcon";
import { usePosts, useTopics } from "@/hooks/useDummy";
import Link from "next/link";

const metaIcons = {
  clock: PlayIcon,
  article: NoteIcon,
};

export default function KoneksiPage() {
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const { posts: apiPosts, loading, error } = usePosts();
  const { topics, loading: topicsLoading } = useTopics();

  useEffect(() => {
    if (topics.length > 0 && !selectedTopicId) {
      setSelectedTopicId(topics[0].id);
    }
  }, [topics, selectedTopicId]);

  const posts = apiPosts.length > 0
    ? apiPosts.map((p) => ({
        author: p.professional?.displayName || 'Unknown',
        username: p.professional?.username ? `@${p.professional.username}` : '@username',
        time: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('id-ID') : '',
        category: p.topics?.[0]?.name || 'Riset',
        avatar: p.professional?.avatarUrl || 'https://i.pravatar.cc/40?img=12',
        meta: p.meta || [],
        title: p.title,
        thumbnail: p.thumbnailUrl || p.mediaUrls?.[0] || 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&h=400&fit=crop',
        views: String(p.stats?.viewCount || 0),
        votes: String(p.stats?.likeCount || 0),
        description: p.content?.slice(0, 200) || '',
      }))
    : [];

  return (
    <div className="min-h-screen bg-white page-p-hero pt-4">
      <div className="container-default">
        <div className="flex gap-xl">
          <div className="flex-1 container-content pl-34">
            {loading && <p className="text-caption text-secondary">Memuat konten...</p>}
            {error && <p className="text-caption text-error">{error}</p>}
            <div className="space-y-8">
              {posts.map((post) => (
                <Link key={post.id || post.title} href="/Home/Koneksi/Relasi" className="block border-b pb-8">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={post.avatar}
                        alt={post.author}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-body-sm text-primary">
                            {post.author}
                          </span>
                          <span className="text-caption text-secondary">
                            {post.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-caption text-secondary mt-0.5">
                          <span>{post.username}</span>
                          <span>{post.category}</span>
                        </div>
                      </div>
                    </div>

                    <button className="w-9 h-9 radius-8 bg-secondary hover:bg-tertiary flex items-center justify-center transition-colors">
                      <BoldConnected18 className="w-5 h-5 text-primary" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 text-caption text-secondary mb-4">
                    {post.meta.map((item) => {
                      const Icon = metaIcons[item.icon];
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-1.5"
                        >
                          {Icon && <Icon className="w-4 h-4" />}
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <Link href="/Home/Koneksi/Konten/Relasi" className="block card-responsive overflow-hidden mb-3">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-72 object-cover"
                    />
                  </Link>

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3 text-caption text-secondary">
                      <span>{post.views} ditonton</span>
                      <span>{post.votes} Votes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="btn btn-text btn-sm radius-8">
                        <ShareIcon className="w-5 h-5 text-secondary" />
                      </button>
                      <button className="btn btn-text btn-sm radius-8">
                        <SaveIcon className="w-5 h-5 text-secondary" />
                      </button>
                      <button className="btn btn-text btn-sm radius-8">
                        <LinearMoreOptions className="w-5 h-5 text-secondary" />
                      </button>
                    </div>
                  </div>

                  <Link href="/Home/Koneksi/Relasi" className="text-body-sm text-primary truncate mb-1 block">
                    {post.title}
                  </Link>

                  <p className="text-caption text-secondary leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                  </Link>
              ))}
            </div>
          </div>

          <KoneksiProfesional topicId={selectedTopicId} />
        </div>
      </div>
    </div>
  );
}