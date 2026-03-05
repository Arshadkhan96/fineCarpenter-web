'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ProductImageGallery({ product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Get all images from the product's images array, fallback to main image
  const allImages = product.images && product.images.length > 0 
    ? product.images.filter(img => img !== '') // Filter out empty strings
    : [product.image]; // Fallback to single main image
  
  // If no images at all, show placeholder
  if (!allImages || allImages.length === 0) {
    return (
      <div className="relative h-[320px] sm:h-[500px] rounded-sm overflow-hidden bg-muted flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">No image available</p>
        </div>
      </div>
    );
  }

  const currentImage = allImages[currentImageIndex];

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="space-y-6">
      {/* Main Image Display */}
      <div className="relative group">
        <div className="relative h-[320px] sm:h-[500px] rounded-sm overflow-hidden bg-muted">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={currentImage}
              alt={`${product.name} - Image ${currentImageIndex + 1}`}
              width={800}
              height={600}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              priority
            />
            
            {/* Image Counter */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-black/70 text-white px-2 sm:px-3 py-1 rounded-sm text-xs sm:text-sm font-medium">
              {currentImageIndex + 1}/{allImages.length}
            </div>
          </div>

          {/* Navigation Arrows - Only show if multiple images */}
          {allImages.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-foreground p-1.5 sm:p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} className="sm:size-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-foreground p-1.5 sm:p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight size={20} className="sm:size-6" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Thumbnail Gallery - Only show if multiple images */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`relative h-20 sm:h-24 rounded-sm overflow-hidden bg-muted transition-all duration-200 hover:scale-105 ${
                currentImageIndex === index 
                  ? 'ring-2 ring-primary ring-offset-2' 
                  : 'hover:opacity-80'
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  width={150}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
