'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import Button from '@/components/ui/Button';

interface TourFilterProps {
  search?: string;
  onSearchChange?: (val: string) => void;
  selectedDuration?: string;
  onDurationChange?: (val: string) => void;
}

const TourFilter: React.FC<TourFilterProps> = ({
  search = '',
  onSearchChange,
  selectedDuration = '',
  onDurationChange,
}) => {
  return (
    <div className="bg-secondary-light p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <p className="font-serif font-bold text-lg text-gray-900">Filters</p>
        <SlidersHorizontal size={18} className="text-gray-600" aria-hidden="true" />
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label htmlFor="tour-search" className="text-sm font-medium text-gray-800 block mb-2">
            Search
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" aria-hidden="true" />
            <input
              id="tour-search"
              type="text"
              value={search}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Where do you want to go?"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>

        {/* Duration */}
        <fieldset>
          <legend className="text-sm font-medium text-gray-800 block mb-2">Duration</legend>
          <div className="space-y-2">
            {['All', '1-3 Days', '4-7 Days', '8-14 Days', '15+ Days'].map((duration) => (
              <label key={duration} className="flex items-center gap-2 cursor-pointer min-h-[28px]">
                <input
                  type="radio"
                  name="duration"
                  checked={(selectedDuration || 'All') === duration}
                  onChange={() => onDurationChange?.(duration === 'All' ? '' : duration)}
                  className="rounded text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">{duration}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Price Range */}
        <div>
          <label htmlFor="tour-price-range" className="text-sm font-medium text-gray-800 block mb-2">
            Price Range
          </label>
          <input
            id="tour-price-range"
            type="range"
            min="0"
            max="1000000"
            aria-label="Price Range"
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>KSH 0</span>
            <span>KSH 1M+</span>
          </div>
        </div>

        {/* Tour Type */}
        <fieldset>
          <legend className="text-sm font-medium text-gray-800 block mb-2">Tour Type</legend>
          <div className="space-y-2">
            {['Safari', 'Beach', 'Cultural', 'Hiking', 'Luxury'].map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer min-h-[28px]">
                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                <span className="text-sm text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <Button className="w-full" onClick={() => {}}>Apply Filters</Button>
      </div>
    </div>
  );
};

export default TourFilter;
