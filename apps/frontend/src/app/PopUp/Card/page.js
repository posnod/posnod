"use client";

export default function Card({ children, className = "" }) {
  return (
    <div
      className={`relative w-full max-w-xl radius-32 border border-hard bg-white px-8 py-14 md:px-12 md:py-16 ${className}`}
    >
      {children}
    </div>
  );
}
