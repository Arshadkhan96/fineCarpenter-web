'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';

export function AnimatedFeaturedProduct() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredProduct = {
    id: 12,
    name: 'Classic Wooden Almirah',
    category: 'Almirah',
    image: '/product-almira.jpg',
    description: 'Traditional wooden wardrobe with spacious compartments and premium craftsmanship',
    price: '₹45,000',
    features: ['Multiple Shelves', 'Hanging Rail', 'Mirror Inside', 'Drawer Storage'],
  };

  return (
    <section className="relative py-14 sm:py-20 overflow-hidden bg-gradient-to-b from-background to-muted/30">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 hidden sm:block w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" 
             style={{ animation: 'float 6s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 hidden sm:block w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"
             style={{ animation: 'float 8s ease-in-out infinite 1s' }} />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-20px); }
          75% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleInCenter {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-slide-in-left {
          animation: slideInFromLeft 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInFromRight 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleInCenter 0.8s ease-out forwards;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .product-image-container {
          perspective: 1000px;
          transition: transform 0.3s ease-out;
        }

        .product-image-container:hover {
          transform: rotateY(10deg) rotateX(-5deg);
        }

        .product-image {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease-out;
        }

        .product-image:hover {
          box-shadow: 0 30px 80px rgba(139, 94, 60, 0.3);
        }

        .shine-effect {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 30%,
            rgba(255, 255, 255, 0.1) 50%,
            transparent 70%
          );
          transform: rotate(45deg);
          animation: shine 3s infinite;
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Animated Category Badge */}
            <div 
              className="animate-slide-in-left"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold text-sm uppercase tracking-widest rounded-full border border-primary/20">
                Featured Collection
              </span>
            </div>

            {/* Animated Title */}
            <div 
              className="animate-slide-in-left"
              style={{ animationDelay: '0.2s' }}
            >
              <h2 
                className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground leading-tight"
                style={{ fontFamily: 'var(--font-heading, serif)' }}
              >
                {featuredProduct.name}
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mt-4 rounded-full" />
            </div>

            {/* Animated Description */}
            <div 
              className="animate-slide-in-left"
              style={{ animationDelay: '0.3s' }}
            >
              <p className="text-base sm:text-lg text-foreground/70 leading-relaxed">
                {featuredProduct.description}
              </p>
            </div>

            {/* Features Grid */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-in-left"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <p className="font-semibold text-foreground mb-1">Handcrafted</p>
                <p className="text-sm text-muted-foreground">Premium quality materials</p>
              </div>
              <div className="p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <p className="font-semibold text-foreground mb-1">Custom Design</p>
                <p className="text-sm text-muted-foreground">Tailored to your needs</p>
              </div>
              <div className="p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <p className="font-semibold text-foreground mb-1">Durable</p>
                <p className="text-sm text-muted-foreground">Built to last decades</p>
              </div>
              <div className="p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <p className="font-semibold text-foreground mb-1">Eco-Friendly</p>
                <p className="text-sm text-muted-foreground">Sustainable materials</p>
              </div>
            </div>

            {/* CTA Button */}
            <div 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-slide-in-left pt-2 sm:pt-4"
              style={{ animationDelay: '0.5s' }}
            >
              <MotionButton asChild className="h-12 sm:h-14 w-full sm:w-auto">
                <Link href={`/products/${featuredProduct.id}`}>
                  View Product
                  <ArrowRight size={20} />
                </Link>
              </MotionButton>
              <MotionButton asChild variant="outline" className="h-12 sm:h-14 w-full sm:w-auto">
                <Link href="/products">Browse All</Link>
              </MotionButton>
            </div>
          </div>

          {/* Right Content - Product Image */}
          <div 
            className="animate-scale-in relative h-72 sm:h-96 lg:h-full min-h-72 sm:min-h-96"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="relative w-full h-full product-image-container">
              {/* Decorative elements */}
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Product Image */}
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-muted to-muted/50 border border-border">
                <Image
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="eager"
                  priority
                />
                <div className="shine-effect absolute inset-0" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-4 rounded-full shadow-lg animate-float-slow font-semibold">
                {featuredProduct.category}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
