import Image from 'next/image';
import Link from 'next/link';

interface DestinationCardProps {
  id: string;
  name: string;
  image: string;
  tourCount?: number;
}

export default function DestinationCard({ id, name, image, tourCount }: DestinationCardProps) {
  const imgSrc =
    image ||
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

  return (
    <Link
      href={`/destinations/${id}`}
      aria-label={`Explore ${name} destination`}
      className="group relative overflow-hidden rounded-xl h-64 block"
    >
      <Image
        src={imgSrc}
        alt={name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-all duration-500 z-10" />
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white">
        <h3 className="text-xl font-serif font-bold mb-1">{name}</h3>
        {tourCount !== undefined && tourCount > 0 && (
          <p className="text-sm text-gray-200">{tourCount} tours available</p>
        )}
      </div>
    </Link>
  );
}
