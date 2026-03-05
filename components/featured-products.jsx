'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAdmin } from '@/app/admin-context';
import { useEffect, useState } from 'react';
import { MotionButton } from '@/components/ui/motion-button';

export function FeaturedProducts() {
  const { products: adminProducts } = useAdmin();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Use admin products directly since they already include localStorage data
    setProducts(adminProducts);
  }, [adminProducts]);

  // Show only featured products or first 6 products as featured
  const featuredProducts = products.filter(p => p.featured).slice(0, 6) || products.slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="text-center mb-10 sm:mb-16">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          style={{ fontFamily: 'var(--font-heading, serif)' }}
        >
          Featured Collection
        </h2>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
          Explore our selection of premium handmade furniture pieces, each crafted with meticulous attention to detail.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {featuredProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group cursor-pointer"
          >
            <div className="relative h-64 sm:h-72 lg:h-80 rounded-sm overflow-hidden mb-4">
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={320}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <p className="text-accent text-sm font-semibold tracking-wide mb-2">
                {product.category}
              </p>
              <h3
                className="text-xl font-bold text-foreground group-hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-heading, serif)' }}
              >
                {product.name}
              </h3>
              <p className="text-muted-foreground text-sm mt-2">{product.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <MotionButton asChild variant="outline">
          <Link href="/products">View All Products</Link>
        </MotionButton>
      </div>
    </section>
  );
}
