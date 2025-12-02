import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- Text Components ---

export const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string; align?: 'left' | 'center' }> = ({ 
  children, 
  subtitle,
  align = 'left' 
}) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'} border-b border-border pb-6`}>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-3">
        {children}
      </h2>
      {subtitle && (
        <p className="text-lg text-muted max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export const SectionHeader: React.FC<{ title: string; icon?: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center gap-3 mb-6">
    {icon && <div className="text-secondary">{icon}</div>}
    <h3 className="text-xl font-bold text-primary uppercase tracking-wide">{title}</h3>
  </div>
);

// --- Container Components ---

export const Container: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`max-w-5xl mx-auto px-6 md:px-8 ${className}`}>
    {children}
  </div>
);

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = "" 
}) => {
  return (
    <div className={`bg-white rounded-xl border border-border shadow-card p-6 md:p-8 ${className}`}>
      {children}
    </div>
  );
};

// --- Badge ---

export const Badge: React.FC<{ children: React.ReactNode; color?: 'blue' | 'gray' | 'green' }> = ({ children, color = 'blue' }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    gray: "bg-gray-100 text-gray-700 border-gray-200",
    green: "bg-green-50 text-green-700 border-green-100",
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${styles[color]}`}>
      {children}
    </span>
  );
};

// --- Tables & Grids ---

export const Grid: React.FC<{ children: React.ReactNode; cols?: 1 | 2 | 3 }> = ({ children, cols = 3 }) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
  };

  return (
    <div className={`grid ${gridCols[cols]} gap-6`}>
      {children}
    </div>
  );
};

// --- Image Slider ---

export const ImageSlider: React.FC<{ images: string[]; className?: string }> = ({ images, className = "" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images || images.length === 0) return null;

  return (
    <div className={`relative w-full aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden border border-gray-200 ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
         <img 
           src={images[currentIndex]} 
           alt={`Slide ${currentIndex + 1}`} 
           className="w-full h-full object-cover"
         />
      </div>
      
      {/* Controls */}
      {images.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1.5 rounded-full shadow-sm transition-all z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1.5 rounded-full shadow-sm transition-all z-10"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
          
          {/* Indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-1.5 h-1.5 rounded-full shadow-sm transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};