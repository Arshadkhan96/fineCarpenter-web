'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MotionButton } from '@/components/ui/motion-button';

const stats = [
  { label: 'Years of Experience', value: 14, suffix: '+' },
  { label: 'Pieces Crafted', value: 500, suffix: '+' },
  { label: 'Handmade', value: 100, suffix: '%' },
  { label: 'Sustainable', staticValue: '\u221E' },
];

function AnimatedNumber({ value, suffix = '', start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 1600;
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(easedProgress * value);

      setCount(nextValue);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    const frameId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(frameId);
  }, [start, value]);

  return (
    <p className="text-4xl font-bold text-primary mb-2">
      {count}
      {suffix}
    </p>
  );
}

export function AboutPreview() {
  const sectionRef = useRef(null);
  const [startCounters, setStartCounters] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounters(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-muted py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Text Content */}
          <div>
            <style>{`
              @keyframes heading-shimmer {
                0% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
            `}</style>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 transition-all duration-700 ${
                startCounters ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{
                fontFamily: 'var(--font-heading, serif)',
                backgroundImage: 'linear-gradient(90deg, var(--foreground), var(--primary), var(--foreground))',
                backgroundSize: '200% 100%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                animation: startCounters ? 'heading-shimmer 2.4s ease-out 0.2s 1 forwards' : 'none',
              }}
            >
              Our Furniture Expertise
            </h2>
            <p className="text-foreground/80 text-base sm:text-lg mb-4 leading-relaxed">
              Fine Carpenter is a specialized furniture studio focused on crafting premium Doors, Almirahs, Kitchen setups, Tables, and custom woodwork. With over 14 years of experience, we deliver durable and stylish furniture designed for modern homes.
            </p>

            <p className="text-foreground/80 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              Our expert craftsmen create each piece with precision using high-quality materials, ensuring strength, functionality, and elegant design. From modular kitchens to custom wardrobes and doors, we bring your ideas into reality.
            </p>
            <MotionButton asChild variant="outline">
              <Link href="/about">Read Our Full Story</Link>
            </MotionButton>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4 sm:p-6 bg-white rounded-sm">
                {typeof stat.value === 'number' ? (
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} start={startCounters} />
                ) : (
                  <p className="text-4xl font-bold text-primary mb-2">{stat.staticValue}</p>
                )}
                <p className="text-foreground/70 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
