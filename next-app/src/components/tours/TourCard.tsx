import Link from 'next/link';
import Image from 'next/image';
import { Clock, Users, Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/formatPrice';

interface TourCardProps {
  id: string;
  title: string;
  image: string;
  duration: string;
  groupSize: string;
  price: number | string;
  rating?: number;
  reviews?: number;
}

const TourCard: React.FC<TourCardProps> = ({
  id,
  title,
  image,
  duration,
  groupSize,
  price,
  rating = 0,
  reviews = 0,
}) => {
  return (
    <Card className="flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold flex items-center gap-1 z-10">
          <Star size={12} className="text-accent fill-accent" />
          {rating} ({reviews})
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors">
          <Link href={`/tours/${id}`} aria-label={`View details for ${title}`}>{title}</Link>
        </h2>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={14} aria-hidden="true" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} aria-hidden="true" />
            <span>{groupSize}</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-600 block">From</span>
            <span className="text-lg font-bold text-primary">{formatPrice(price)}</span>
          </div>
          <Link href={`/tours/${id}`} aria-label={`View details for ${title}`}>
            <Button size="sm" variant="outline">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default TourCard;
