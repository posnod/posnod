import React from 'react';

export default function HeaderRight({ label = 'Profesional Teratas', icon: Icon }) {
  const isSearchLabel = label === 'Mulai Dari Topik';

  return (
    <div className="flex items-center">
      {Icon ? (
        <span style={{ position: 'relative', left: '-400px' }}>
          <Icon className="w-4 h-4 text-gray-500" />
        </span>
      ) : (
        <span className="text-base text-gray-500">
          {label}
          {isSearchLabel && <span className="text-white">___</span>}
        </span>
      )}
    </div>
  );
}