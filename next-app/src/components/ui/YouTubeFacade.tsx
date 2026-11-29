'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

interface YouTubeFacadeProps {
  videoId: string;
  start?: number;
  title?: string;
}

export default function YouTubeFacade({
  videoId,
  start,
  title = 'YouTube video player',
}: YouTubeFacadeProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const startParam = start ? `&start=${start}` : '';
  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1${startParam}`;
  const thumbSrc = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="relative pt-[56.25%] rounded-xl overflow-hidden shadow-lg bg-black">
      {isLoaded ? (
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={embedSrc}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsLoaded(true)}
          aria-label={`Play ${title}`}
          className="absolute inset-0 w-full h-full group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Image
            src={thumbSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-700 text-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
              <Play size={28} fill="currentColor" className="ml-1" />
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
