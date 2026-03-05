'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';

const products = [
  {
    id: 1,
    name: 'Classic Dining Chair',
    category: 'Chair',
    image: '/chair7.jpg',
    description: 'Handcrafted wooden dining chair with premium finish',
  },
  {
    id: 2,
    name: 'Glass Almirah',
    category: 'Almirah',
    image: '/Almira7.jpg',
    description: 'A modern transparent glass almirah designed for stylish storage, offering clear visibility and a premium look for your space.',
  },
  {
    id: 3,
    name: 'Coffee Table',
    category: 'Custom Work',
    image: '/Dining7.jpg',
    description: 'A modern coffee table designed for living rooms, ideal for placing decor, drinks, and everyday essentials.',
  },
];

export function Animated3DCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  useEffect(() => {
    if (!isAutoPlay) return;

    autoPlayRef.current = setInterval(nextSlide, 5000);
    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlay]);

  const handleMouseEnter = () => setIsAutoPlay(false);
  const handleMouseLeave = () => setIsAutoPlay(true);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-background to-muted py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-heading, serif)' }}
          >
            Latest Collection
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Explore our stunning handmade furniture pieces with interactive 3D preview
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative h-[760px] sm:h-[840px] md:h-[600px] rounded-sm overflow-hidden bg-card shadow-2xl"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Slides */}
          <div className="relative w-full h-full flex">
            {products.map((product, index) => {
              const offset = (index - currentIndex + products.length) % products.length;
              const isActive = offset === 0;
              const isNext = offset === 1;
              const isPrev = offset === products.length - 1;

              return (
                <div
                  key={product.id}
                  className={`absolute w-full h-full transition-all duration-700 ease-out ${
                    isActive
                      ? 'opacity-100 scale-100 z-20'
                      : isNext
                      ? 'opacity-0 scale-95 translate-x-full z-10'
                      : isPrev
                      ? 'opacity-0 scale-95 -translate-x-full z-10'
                      : 'opacity-0 z-0'
                  }`}
                >
                  <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center p-4 sm:p-8 md:p-12">
                    {/* Image Section */}
                    <div className="relative h-full flex items-center justify-center group">
                      <div className="relative w-full h-56 sm:h-80 md:h-full rounded-sm overflow-hidden">
                        {/* 3D Perspective Effect */}
                        <div
                          className="relative w-full h-full transition-transform duration-300"
                          style={{
                            perspective: '1000px',
                            transform: isActive ? 'rotateY(0deg)' : 'rotateY(25deg)',
                          }}
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={600}
                            height={400}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          {/* Shine Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />
                        </div>
                      </div>

                      {/* Floating Elements */}
                      <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block" />
                      <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block" />
                    </div>

                    {/* Content Section */}
                    <div className={`transition-all duration-700 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
                      {/* Category Badge */}
                      <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-accent text-xs sm:text-sm font-semibold tracking-widest uppercase">
                          {product.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6 leading-tight"
                        style={{ fontFamily: 'var(--font-heading, serif)' }}
                      >
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-foreground/70 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Features List */}
                      <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-3 text-foreground/60">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          Handcrafted with premium materials
                        </li>
                        <li className="flex items-center gap-3 text-foreground/60">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          Custom specifications available
                        </li>
                        <li className="flex items-center gap-3 text-foreground/60">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          Sustainable & eco-friendly
                        </li>
                      </ul>

                      {/* CTA Button */}
                      <MotionButton asChild>
                        <Link href={`/products/${product.id}`}>View Details</Link>
                      </MotionButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-[34%] md:top-1/2 -translate-y-1/2 z-30 bg-primary/80 hover:bg-primary text-primary-foreground p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} className="sm:size-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-[34%] md:top-1/2 -translate-y-1/2 z-30 bg-primary/80 hover:bg-primary text-primary-foreground p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Next slide"
          >
            <ChevronRight size={20} className="sm:size-6" />
          </button>

          {/* Progress Dots */}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 sm:gap-3">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'bg-primary w-8 h-3'
                    : 'bg-primary/40 hover:bg-primary/60 w-3 h-3'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <MotionButton asChild variant="outline">
            <Link href="/products">View All Products</Link>
          </MotionButton>
        </div>
      </div>
    </section>
  );
}
