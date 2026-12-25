'use client';

import React, { useState } from "react";
import Button from "@/components/foundations/Button";
import TopikProfesional from "@/app/Home/TopikProfesional";
import LinearMoreOptions from "@/components/icons/pages/LinearMoreOptions";
import { useTopics } from "@/hooks/useDummy";

export default function TopikPage() {
  const [selectedTopic, setSelectedTopic] = useState('riset');
  const { topics, loading, error } = useTopics();

  const displayTopics = topics.map((t) => ({ id: t.id, label: t.name }));

  return (
    <div className="min-h-screen bg-white page-p-hero ">
      <div className="container-default">
        <div className="flex gap-12">
          <div className="flex-1 container-content pl-24">
            {/* Topic Cards */}
            {loading && <p className="text-caption text-secondary">Memuat topik...</p>}
            {error && <p className="text-caption text-error">{error}</p>}
            {displayTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id)}
                className="bg-secondary rounded-2xl p-6 mb-4 flex items-start justify-between cursor-pointer transition-colors hover:bg-tertiary"
              >
                <h3 className="text-body-sm text-primary">{topic.label}</h3>
                <Button variant="text" size="sm" radius="full" className="p-1">
                  <LinearMoreOptions className="w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>

          <TopikProfesional selectedTopic={selectedTopic} />
        </div>
      </div>
    </div>
  );
}
