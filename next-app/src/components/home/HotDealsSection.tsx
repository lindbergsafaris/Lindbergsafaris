'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { getWhatsAppLink } from '@/lib/utils';
import { HotDeal } from '@/types';

interface HotDealsSectionProps {
  deals: HotDeal[];
}

const HotDealsSection = ({ deals }: HotDealsSectionProps) => {
  const [selectedDeal, setSelectedDeal] = useState<HotDeal | null>(null);

  const activeDeals = useMemo(() => {
    const now = new Date();
    return (deals || []).filter((deal) => {
      if (!deal.dealExpiry) return true;
      return new Date(deal.dealExpiry) > now;
    });
  }, [deals]);

  if (activeDeals.length === 0) return null;

  return (
    <>
      {/* Lightbox Modal */}
      {selectedDeal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8 animate-in fade-in duration-300"
          onClick={() => setSelectedDeal(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors z-[110] flex items-center justify-center w-11 h-11"
            aria-label="Close deal preview"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedDeal(null);
            }}
          >
            <X size={40} />
          </button>

          <div
            className="relative max-w-3xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[65vh] aspect-video">
              <Image
                src={selectedDeal.image?.url || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                alt={selectedDeal.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
            <div className="text-center text-white">
              <h3 className="text-xl md:text-3xl font-serif font-bold mb-2">{selectedDeal.title}</h3>
              {selectedDeal.tag && (
                <span className="bg-red-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                  {selectedDeal.tag}
                </span>
              )}
            </div>
            <Button
              size="lg"
              className="mt-4 bg-white text-primary hover:bg-primary hover:text-white border-none rounded-full px-12"
              onClick={() =>
                window.open(
                  getWhatsAppLink(
                    selectedDeal.whatsappMessage || `I am interested in the ${selectedDeal.title} offer`,
                    selectedDeal.whatsappNumber
                  ),
                  '_blank'
                )
              }
            >
              Inquire About Deal
            </Button>
          </div>
        </div>
      )}

      {/* Deals Grid */}
      <div className="flex flex-wrap gap-8">
        {activeDeals.map((deal) => {
          const isExpired = deal.dealExpiry ? new Date(deal.dealExpiry) < new Date() : false;
          const imgSrc =
            deal.image?.url ||
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
          return (
            <div
              key={deal._id}
              className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl group flex flex-grow flex-col justify-end cursor-pointer basis-full md:basis-[calc(50%-2rem)] lg:basis-[calc(33.333%-2rem)]"
              onClick={() => setSelectedDeal(deal)}
            >
              <Image
                src={imgSrc}
                alt={deal.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20 z-10" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
                {deal.tag && (
                  <div className="bg-red-600 text-white text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-full shadow-lg">
                    {deal.tag}
                  </div>
                )}
                <div
                  className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md ${
                    isExpired ? 'bg-black/50 text-white' : 'bg-white/20 text-white border border-white/30'
                  }`}
                >
                  {isExpired ? 'Expired' : 'Live Deal'}
                </div>
              </div>

              <div className="relative z-20 p-6 text-white">
                <h3 className="text-xl font-serif font-bold mb-1">{deal.title}</h3>
                {deal.tag && (
                  <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {deal.tag}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default HotDealsSection;
