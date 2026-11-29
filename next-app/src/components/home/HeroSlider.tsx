'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { HeroSlide } from '@/types';

interface HeroSliderProps {
  slides: HeroSlide[];
}

const HeroSlider = ({ slides }: HeroSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));

  const goTo = useCallback(
    (index: number) => {
      if (!slides || slides.length === 0) return;
      const next = (index + slides.length) % slides.length;
      setCurrentSlide(next);
      setLoadedSlides((prev) => {
        const s = new Set(prev);
        s.add(next);
        s.add((next + 1) % slides.length);
        return s;
      });
    },
    [slides]
  );

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setLoadedSlides((prevLoaded) => {
          const s = new Set(prevLoaded);
          s.add(next);
          s.add((next + 1) % slides.length);
          return s;
        });
        return next;
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden group">
      {slides.map((slide, index) => {
        const imageUrl =
          typeof slide.image === 'string' ? slide.image : slide.image?.url || '';
        const isActive = index === currentSlide;
        const shouldRender = loadedSlides.has(index);

        if (!shouldRender) return null;

        return (
          <div
            key={slide._id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={imageUrl}
                alt={slide.title}
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority={index === 0}
                fetchPriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? undefined : 'lazy'}
              />
              <div className="absolute inset-0 bg-black/50" />
            </div>
            <Container className="relative h-full flex items-center justify-center text-center z-20">
              <div className="max-w-4xl mx-auto px-4">
                {isActive ? (
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight animate-fade-in-up">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight animate-fade-in-up">
                    {slide.title}
                  </h2>
                )}
                {slide.subtitle && (
                  <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-100 animate-fade-in-up delay-100">
                    {slide.subtitle}
                  </p>
                )}
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-200">
                  <Link href={slide.primaryButtonLink || '/contact'}>
                    <Button size="lg">{slide.primaryButtonText || 'Start Your Journey'}</Button>
                  </Link>
                  <Link href={slide.secondaryButtonLink || '/tours'}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-white border-white hover:bg-white hover:text-primary"
                    >
                      {slide.secondaryButtonText || 'View Our Tours'}
                    </Button>
                  </Link>
                </div>
              </div>
            </Container>
          </div>
        );
      })}

      {/* Carousel Controls */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => goTo(currentSlide - 1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-black/20 hover:bg-black/40 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={() => goTo(currentSlide + 1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-black/20 hover:bg-black/40 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            <ChevronRight size={32} />
          </button>

          {/* Carousel Indicators — 44x44 touch targets */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-1">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className="w-11 h-11 flex items-center justify-center"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : undefined}
              >
                <span
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? 'bg-white scale-110' : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
