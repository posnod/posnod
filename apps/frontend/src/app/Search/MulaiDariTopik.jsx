'use client';

import React from 'react';
import FooterLinks from "@/app/FooterPage/Footer";
import { useTopics } from "@/hooks/useDummy";

export default function KategoriList({ selectedTopic }) {
  const { topics, loading, error } = useTopics();

  const topicColors = {
    'riset': '#009688',
    'desain': '#9D2B53',
  };

  return (
    <div className="hidden lg:block w-80 ml-28 mr-14">
      <div className="space-y-5">
        {loading && <p className="text-caption text-secondary">Memuat topik...</p>}
        {error && <p className="text-caption text-error">{error}</p>}
        {!loading && !error && selectedTopic && topics.map((topic) => (
          <div
            key={topic.id}
            className="flex items-start justify-between gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#F8F9FA]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ color: topic.color || topicColors[topic.slug] || topicColors[topic.id] || '#009688' }}
                >
                  <path
                    d="M12 2C13.5 5.5 15.5 7.5 19 9C15.5 10.5 13.5 12.5 12 16C10.5 12.5 8.5 10.5 5 9C8.5 7.5 10.5 5.5 12 2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 8C13.5 11.5 15.5 13.5 19 15C15.5 16.5 13.5 18.5 12 22C10.5 18.5 8.5 16.5 5 15C8.5 13.5 10.5 11.5 12 8Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-body-sm font-semibold text-primary">
                  {topic.name}
                </h3>
                <p className="mt-1 text-caption text-secondary leading-relaxed line-clamp-2 pr-2">
                  {topic.description}
                </p>
              </div>
            </div>
            <div className="shrink-0 mt-1">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-tertiary hover:text-primary transition-colors"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      <FooterLinks />
    </div>
  );
}