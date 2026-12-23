'use client';

import { useState } from 'react';
import VideoArticleCard from '../Video/page';
import FullArticlePage from '../Artikel/page';
import DaftarUnit from '../DaftarUnit';

export default function ArticlePage() {
  const [view, setView] = useState('video');

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-auto" style={{ left: 64 }}>
      <div className="flex gap-6 px-4 sm:px-6 py-8">
        <div className="flex-1 container-reading">
          {view === 'video' ? (
            <VideoArticleCard onReadArticle={() => setView('article')} />
          ) : (
            <FullArticlePage onBack={() => setView('video')} />
          )}
        </div>
        <div className="hidden lg:block w-80 shrink-0 ml-28">
          <DaftarUnit />
        </div>
      </div>
    </div>
  );
}
