'use client';

import '@/styles/global.css';
import Header from "@/components/layouts/header/Header";
import Footer from "@/components/layouts/footer/Footer";
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const showChrome = pathname === '/';

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen overflow-x-hidden" suppressHydrationWarning>
        {isLoading && (
          <div className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center" suppressHydrationWarning>
            <div className="w-16 h-16 mb-8">
            <image
              src="/images/LogoLoading.png"
              alt="Posnod Logo"
              className="w-full h-full object-contain" suppressHydrationWarning
            />
            </div>
            <p className="text-sm text-secondary fixed bottom-4 left-0 right-0 text-center">
              <span className="font-bold">Media</span>{" "}
              <span className="font-normal">from</span>{" "}
              <span className="font-bold">Posnod</span>
            </p>
          </div>
        )}

        {!isLoading && showChrome && <Header variant="template" />}
        <div className="grow flex flex-col min-h-0">{children}</div>
        {showChrome && <Footer />}
      </body>
    </html>
  );
}
