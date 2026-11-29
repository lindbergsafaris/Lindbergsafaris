'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

const GoogleReviewsWidget = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="w-full max-w-7xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-4 text-white text-shadow-sm">
        Guest Reviews
      </h2>

      <div className="reviews-widget-container min-h-[200px]">
        {shouldLoad && (
          <div
            className="elfsight-app-ab815ad9-b6ae-466e-af65-87a739d0b122"
            data-elfsight-app-lazy
          />
        )}
      </div>

      {shouldLoad && (
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="afterInteractive"
        />
      )}
    </div>
  );
};

export default GoogleReviewsWidget;
