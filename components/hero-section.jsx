'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MotionButton } from '@/components/ui/motion-button';

export function HeroSection() {
  return (
    <section className="relative h-[520px] sm:h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/hero-workshop.jpg"
        alt="Fine Carpenter Workshop"
        width={1920}
        height={700}
        className="absolute inset-0 w-full h-full object-cover"
        priority
        loading="eager"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto pt-8 sm:pt-0">
        <h1
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight backdrop-blur-sm"
          style={{ fontFamily: 'var(--font-heading, serif)' }}
        >
          Crafting Quality Woodwork
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-white/90">
          Premium handmade furniture & custom carpentry
        </p>
        <MotionButton asChild>
          <Link href="/products">Explore Products</Link>
        </MotionButton>
      </div>
    </section>
  );
}
