import { useState } from 'react';
import { GalleryItem } from '../types';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getImageOverlayText } from '../data';

interface GallerySectionProps {
  items?: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'All Activities' },
    { id: 'medical', label: 'Medical Camps' },
    { id: 'nutrition', label: 'Mid-Day Meals' },
    { id: 'education', label: 'Education Hub' },
    { id: 'marriage', label: 'Marriage Support' }
  ];

  const sourceItems = items || [];

  const filteredItems = activeFilter === 'all'
    ? sourceItems
    : sourceItems.filter(item => item.programId === activeFilter);

  const openLightbox = (index: number) => {
    // Need to map the filtered index back to the index in the active list
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
  };

  const prevSlide = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            id={`btn-filter-${filter.id}`}
            onClick={() => {
              setActiveFilter(filter.id);
              closeLightbox();
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all ${
              activeFilter === filter.id
                ? 'bg-emerald-800 text-white shadow-md shadow-emerald-900/10 scale-102'
                : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-100 hover:border-emerald-700'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid of gallery items */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              key={item.id}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-300"
              onClick={() => openLightbox(index)}
            >
              {/* Image with referrerPolicy */}
              <div className="aspect-4/3 relative w-full overflow-hidden bg-gray-100">
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />

                {/* Watermark Overlay */}
                <div className="absolute top-3 right-3 z-10 bg-emerald-950/85 backdrop-blur-sm px-2 py-1 rounded-lg text-[9px] font-bold text-white tracking-wider border border-emerald-500/20 shadow-sm flex items-center gap-1 uppercase font-mono">
                  <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse"></span>
                  <span className="text-amber-400 font-extrabold">{getImageOverlayText(item.src).company}</span>
                  <span className="text-emerald-500">•</span>
                  <span>{getImageOverlayText(item.src).location}</span>
                </div>
                
                {/* Black Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between text-white">
                    <p className="text-xs font-semibold tracking-wide uppercase text-amber-400">
                      {item.programId.charAt(0).toUpperCase() + item.programId.slice(1)}
                    </p>
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-xs font-medium text-gray-100 mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>

              {/* Card Footer (Static details shown on default mobile) */}
              <div className="p-3 bg-white border-t border-gray-50 sm:block">
                <div className="flex items-center gap-1 text-emerald-700 font-bold text-[10px] uppercase tracking-wider">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{item.programId}</span>
                </div>
                <p className="text-xs font-semibold text-gray-800 mt-1 truncate">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-4"
          >
            {/* Top Bar controls */}
            <div className="flex items-center justify-between text-white p-2">
              <span className="text-xs font-bold font-mono tracking-wider text-gray-400">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              
              <button
                onClick={closeLightbox}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Middle slide viewer */}
            <div className="relative flex-1 flex items-center justify-center max-w-5xl mx-auto w-full group">
              {/* Left Control */}
              <button
                onClick={prevSlide}
                className="absolute left-2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10 cursor-pointer hidden sm:block"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Image */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative max-h-[70vh] max-w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-900"
              >
                <img
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] max-w-full object-contain mx-auto"
                />

                {/* Watermark Overlay */}
                <div className="absolute top-4 right-4 z-10 bg-emerald-950/85 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] font-bold text-white tracking-widest border border-emerald-500/20 shadow-md flex items-center gap-1.5 uppercase font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                  <span className="text-amber-400 font-extrabold">{getImageOverlayText(filteredItems[lightboxIndex].src).company}</span>
                  <span className="text-emerald-500">•</span>
                  <span>{getImageOverlayText(filteredItems[lightboxIndex].src).location}</span>
                </div>
              </motion.div>

              {/* Right Control */}
              <button
                onClick={nextSlide}
                className="absolute right-2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10 cursor-pointer hidden sm:block"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Bar captions */}
            <div className="bg-black/85 text-white max-w-3xl mx-auto w-full p-4 rounded-xl border border-white/5 text-center space-y-1 mb-4">
              <p className="text-amber-400 font-bold uppercase tracking-widest text-[10px]">
                {filteredItems[lightboxIndex].programId.toUpperCase()} Activity
              </p>
              <p className="text-sm font-medium text-gray-100">
                {filteredItems[lightboxIndex].caption}
              </p>
              <p className="text-xs text-gray-400 leading-normal">
                {filteredItems[lightboxIndex].alt}
              </p>
            </div>

            {/* Swipe actions helper on mobile */}
            <div className="sm:hidden flex justify-center gap-4 text-white pb-4">
              <button onClick={prevSlide} className="px-4 py-2 bg-white/10 rounded-lg text-xs font-bold">← Previous</button>
              <button onClick={nextSlide} className="px-4 py-2 bg-white/10 rounded-lg text-xs font-bold">Next →</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
