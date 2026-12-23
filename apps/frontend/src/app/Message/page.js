'use client';

import MessageSidebar from './sidebar/page';
import MessageEmptyState from './content/page';

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen bg-white">
      <MessageSidebar
        onNewMessage={() => {}}
        onOpenDiscussion={() => {}}
        onOpenDraft={() => {}}
        onBrowseChannels={() => {}}
      />
      <main className="flex-1 overflow-y-auto p-6">
        <MessageEmptyState onStartMessage={() => {}} />
      </main>
    </div>
  );
}
