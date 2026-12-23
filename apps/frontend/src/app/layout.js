'use client';

import '@/styles/global.css';
import Header from "@/components/layouts/header/Header";
import Sidebar from "@/components/layouts/sidebar/Sidebar";
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const isMessageRoute = pathname === '/Message' || pathname.startsWith('/Message/');

  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen overflow-x-hidden">
        {isLoading && (
          <div className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center">
            <div className="w-16 h-16 mb-8">
              <img
                src="/images/LogoLoading.png"
                alt="Posnod Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-secondary fixed bottom-4 left-0 right-0 text-center">
              <span className="font-bold">Media</span>{" "}
              <span className="font-normal">from</span>{" "}
              <span className="font-bold">Posnod</span>
            </p>
          </div>
        )}

        {!isLoading && (
          <div className="flex flex-1 flex-col min-h-screen">
            {!isMessageRoute && <Header variant="template" className="relative z-10" />}
            <div className="flex flex-1 min-h-0">
              <Sidebar className="z-20" />
              <div className="flex-1 flex flex-col min-w-0 pl-16">
                <main className="flex-1">{children}</main>
              </div>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}