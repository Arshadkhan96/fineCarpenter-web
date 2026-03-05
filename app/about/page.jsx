'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

const stats = [
  { label: 'Years Experience', value: 14, suffix: '+' },
  { label: 'Projects', value: 500, suffix: '+' },
  { label: 'Custom Work', value: 100, suffix: '%' },
  { label: 'Design Possibilities', staticValue: '\u221E' },
];

function AnimatedStat({ value, suffix = '', start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 1500;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [start, value]);

  return (
    <p className="text-3xl font-bold text-primary">
      {count}
      {suffix}
    </p>
  );
}

export default function AboutPage() {
  const statsRef = useRef(null);
  const [startStats, setStartStats] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <section className="relative h-[300px] sm:h-[400px] flex items-center justify-center overflow-hidden">
          <Image src="/hero-workshop.jpg" alt="Workshop" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10 text-center text-white px-4">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold backdrop-blur-sm">
              Our Story -
              <span className="text-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"> Designed for </span>
              Modern Living
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-gray-200">
              Crafting Doors, Wardrobes and Kitchens with precision and passion.
            </p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <section className="mb-20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Crafting Doors, Kitchens and Wardrobes</h2>

            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              Fine Carpenter began with a simple belief - wood is not just material, it is emotion. We specialize in
              creating premium wooden doors, modern wardrobes (almirah), and functional modular kitchens designed for
              real living spaces.
            </p>

            <p className="text-base sm:text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
              By combining traditional craftsmanship with modern design, we build interiors that are elegant, durable,
              and perfectly suited for everyday life.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">What We Build</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/Door1.png" alt="Door" width={400} height={300} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2">Doors</h3>
                  <p className="text-gray-600">Premium wooden doors designed for strength, security, and a beautiful entrance.</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/Almira.jpg" alt="Wardrobe" width={400} height={300} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2">Almira / Wardrobe</h3>
                  <p className="text-gray-600">Smart storage solutions with modern design and maximum space efficiency.</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/kitchen.jpg" alt="Kitchen" width={400} height={300} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2">Kitchen</h3>
                  <p className="text-gray-600">Modular kitchens designed for comfort, functionality, and modern lifestyle.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-20 bg-muted p-6 sm:p-10 rounded-xl text-center">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              To create high-quality wooden interiors that combine beauty, durability, and functionality. We focus on
              delivering craftsmanship that enhances everyday living spaces.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-10">How We Work</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/design.jpg" alt="Design" width={300} height={200} className="w-full h-40 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold">Design</h3>
                  <p className="text-sm text-gray-600">Understanding your vision and needs.</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/Planing.webp" alt="Planning" width={300} height={200} className="w-full h-40 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold">Planning</h3>
                  <p className="text-sm text-gray-600">Creating detailed layouts.</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/Crafting2.jpg" alt="Crafting" width={300} height={200} className="w-full h-40 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold">Crafting</h3>
                  <p className="text-sm text-gray-600">Precision woodworking process.</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <Image src="/Installation.jpg" alt="Installation" width={300} height={200} className="w-full h-40 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold">Installation</h3>
                  <p className="text-sm text-gray-600">Final setup at your home.</p>
                </div>
              </div>
            </div>
          </section>

          <section ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-t border-b py-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                {typeof stat.value === 'number' ? (
                  <AnimatedStat value={stat.value} suffix={stat.suffix} start={startStats} />
                ) : (
                  <p className="text-3xl font-bold text-primary">{stat.staticValue}</p>
                )}
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
