'use client';

import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { ProductImageGallery } from '@/components/product-image-gallery';
import Link from 'next/link';
import Image from 'next/image';
import { use } from 'react';
import { useAdmin } from '@/app/admin-context';
import { MotionButton } from '@/components/ui/motion-button';

const defaultProducts = {
  1: {
    name: 'Classic Dining Chair',
    category: 'Chair',
    image: '/chair7.jpg',
    description: 'Handcrafted wooden dining chair with premium finish',
    fullDescription:
      'Our Classic Dining Chair is the perfect blend of comfort and elegance. Handcrafted from premium solid wood, this chair features meticulous attention to detail and superior craftsmanship. Each chair is individually finished to bring out the natural beauty of the wood grain.',
    details: [
      'Premium quality construction',
      'Handcrafted finish',
      'Solid wood construction',
      'Hand-applied finish',
      'Ergonomic design',
      'Dimensions: 45"H x 18"W x 20"D',
      'Weight capacity: 300 lbs',
      'Fully customizable',
    ],
  },
  2: {
    name: 'Artistic Glass Almirah',
    category: 'Almirah',
    image: '/Almira7.jpg',
    description: 'A modern transparent glass almirah designed for stylish storage, offering clear visibility and a premium look for your space.',
    fullDescription:
      'Our Artistic Glass Almirah is a stunning blend of modern design and traditional craftsmanship. Featuring a solid wood frame with tempered glass panels, this almirah offers both style and functionality. Perfect for displaying your cherished items while keeping them protected.',
    details: [
      'Solid wood construction',
      'Seats 6-8 people',
      'Dimensions: 72"L x 36"W x 30"H',
      'Hand-finished surface',
      'Extendable options available',
      'Custom sizes upon request',
    ],
  },
  3: {
    name: 'Coffee Table',
    category: 'Custom Work',
    image: '/Dining7.jpg',
    description: 'A modern coffee table designed for living rooms, ideal for placing decor, drinks, and everyday essentials.',
    fullDescription:
      'Our Custom Coffee Table is designed to meet your exact needs. Whether you need a statement piece for your living room or a functional table for your home office, we craft each table to your specifications. Choose from a variety of wood types, finishes, and hardware.',
      details: [
      'Fully customizable design',
      'Premium wood selection',
      'Multiple door and drawer options',
      'Adjustable shelving',
      '6-8 week lead time',
      'Professional installation available',
    ],
  },
  4: {
    name: 'Wooden Door',
    category: 'Door',
    image: '/product-door.jpg',
    description: 'Premium handcrafted wooden entrance door',
    fullDescription:
      'Make a statement with our premium Wooden Door. Each door is handcrafted to perfection with attention to every detail. Our doors are built to last and provide both security and aesthetic appeal to any home or business.',
    details: [
      'Solid wood construction',
      'Weather-resistant finish',
      'Custom sizing available',
      'Various wood species to choose from',
      'Hardware included',
      'Professional installation recommended',
    ],
  },
  5: {
    name: 'Modern Bookshelf',
    category: 'Custom Work',
    image: '/product-cabinet.jpg',
    description: 'Contemporary wooden bookshelf for any space',
    fullDescription:
      'Display your collection with style using our Modern Bookshelf. Combining minimalist design with sturdy construction, this bookshelf adds character to any room while providing ample storage.',
    details: [
      'Premium wood construction',
      'Multiple shelving options',
      'Dimensions: 60"H x 36"W x 12"D',
      'Weight capacity: 500 lbs',
      'Wall-mounted or freestanding',
      'Custom finishes available',
    ],
  },
  6: {
    name: 'Executive Chair',
    category: 'Chair',
    image: '/product-chair.jpg',
    description: 'Premium executive office chair in natural wood',
    fullDescription:
      'Elevate your office with our Executive Chair. Combining luxury with functionality, this chair is perfect for the discerning professional. Handcrafted from premium wood with superior comfort and support.',
    details: [
      'Solid wood frame',
      'Premium leather or fabric upholstery',
      'Swivel and height-adjustable base',
      'Dimensions: 40"H x 26"W x 28"D',
      'Weight capacity: 350 lbs',
      'Fully customizable materials',
    ],
  },
  7: {
    name: 'Conference Table',
    category: 'Table',
    image: '/product-table.jpg',
    description: 'Large wooden conference table for boardrooms',
    fullDescription:
      'Impress your clients with our impressive Conference Table. Built for durability and style, this table is ideal for corporate boardrooms and executive offices. Custom sizes and finishes available.',
    details: [
      'Solid wood construction',
      'Seats 10-14 people',
      'Dimensions: 120"L x 48"W x 30"H',
      'Integrated cable management',
      'Custom configurations',
      'Delivery and installation included',
    ],
  },
  8: {
    name: 'Decorative Door Frame',
    category: 'Door',
    image: '/product-door-carved.jpg',
    description: 'Artistic wooden door frame with intricate details',
    fullDescription:
      'Add architectural interest to your home with our Decorative Door Frame. Each frame is hand-carved with intricate details, showcasing the artistry of master craftsmen. A true statement piece for any entryway.',
    details: [
      'Hand-carved details',
      'Premium wood selection',
      'Custom dimensions available',
      'Multiple finish options',
      'Compatible with any door',
      'Professional installation available',
    ],
  },
  9: {
    name: 'Modern Kitchen Cabinets',
    category: 'Custom Work',
    image: '/product-cabinet.jpg',
    description: 'Custom wooden kitchen cabinets with modern design',
    fullDescription:
      'Transform your kitchen with our Modern Kitchen Cabinets. Combining functionality with elegant design, these cabinets are crafted to maximize storage while maintaining a clean, contemporary aesthetic. Perfect for modern homes.',
    details: [
      'Solid wood construction',
      'Soft-close drawers and doors',
      'Custom configurations available',
      'Multiple wood species and finishes',
      'Premium hardware included',
      'Professional installation service',
    ],
  },
  10: {
    name: 'Kitchen Island',
    category: 'Custom Work',
    image: '/product-table.jpg',
    description: 'Multi-functional wooden kitchen island with storage',
    fullDescription:
      'Enhance your kitchen functionality with our Kitchen Island. This versatile piece provides additional workspace, storage, and seating options. Crafted from premium wood with attention to both form and function.',
    details: [
      'Solid wood construction',
      'Built-in storage cabinets',
      'Optional seating space',
      'Customizable dimensions',
      'Multiple finish options',
      'Durable countertop surface',
    ],
  },
  11: {
    name: 'Bay Window',
    category: 'Custom Work',
    image: '/product-door.jpg',
    description: 'Elegant wooden bay window for natural light',
    fullDescription:
      'Bring natural light and architectural beauty to your home with our Bay Window. Handcrafted from premium wood, these windows create a cozy nook while adding character to any room. Perfect for reading areas or dining spaces.',
    details: [
      'Solid wood frame construction',
      'Weather-resistant finish',
      'Custom sizing available',
      'Multiple glass options',
      'Energy-efficient design',
      'Professional installation required',
    ],
  },
  12: {
    name: 'Casement Window',
    category: 'Custom Work',
    image: '/product-door.jpg',
    description: 'Classic wooden casement window with modern functionality',
    fullDescription:
      'Combine traditional craftsmanship with modern convenience in our Casement Window. These windows open outward for maximum ventilation and are crafted to provide excellent insulation while maintaining timeless aesthetic appeal.',
    details: [
      'Solid wood construction',
      'Smooth crank operation',
      'Weather-stripping for energy efficiency',
      'Custom sizes and shapes',
      'Multiple finish options',
      'Hardware included',
    ],
  },
  13: {
    name: 'Latest Design Door',
    category: 'Door',
    image: '/product-door-carved.jpg',
    description: 'Contemporary wooden door with modern design elements',
    fullDescription:
      'Make a bold statement with our Latest Design Door. Featuring contemporary patterns and innovative design elements, this door combines modern aesthetics with traditional woodworking techniques for a truly unique entryway.',
    details: [
      'Modern geometric patterns',
      'Solid wood construction',
      'Customizable design elements',
      'Premium finish options',
      'Smart lock compatibility',
      'Weather-resistant treatment',
    ],
  },
  14: {
    name: 'Sliding Barn Door',
    category: 'Door',
    image: '/product-door.jpg',
    description: 'Rustic wooden sliding barn door with modern hardware',
    fullDescription:
      'Add character and space-saving functionality with our Sliding Barn Door. Perfect for pantries, closets, or room dividers, these doors combine rustic charm with smooth operation and modern hardware.',
    details: [
      'Reclaimed wood options available',
      'Smooth sliding mechanism',
      'Modern hardware included',
      'Custom sizes and finishes',
      'Easy installation',
      'Space-saving design',
    ],
  },
  15: {
    name: 'Double Hung Window',
    category: 'Custom Work',
    image: '/product-door.jpg',
    description: 'Traditional wooden double hung window with modern efficiency',
    fullDescription:
      'Classic design meets modern performance in our Double Hung Window. Both sashes operate for flexible ventilation, while providing excellent energy efficiency and timeless appeal for any home style.',
    details: [
      'Solid wood construction',
      'Dual sash operation',
      'Energy-efficient glazing',
      'Custom sizing available',
      'Traditional hardware options',
      'Professional installation recommended',
    ],
  },
};

export default function ProductDetailsPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { products: contextProducts } = useAdmin();
  
  const productId = parseInt(params.id);
  
  // Try to find in context products first, fallback to default
  let foundProduct = contextProducts.find(p => p.id === productId);
  
  // If not found in context, try default products
  if (!foundProduct) {
    foundProduct = defaultProducts[productId];
  }
  
  // Ensure product has all required properties with safe defaults
  const product = foundProduct ? {
    details: [],
    description: '',
    fullDescription: '',
    images: [],
    price: '',
    ...foundProduct,
    details: foundProduct.details || [],
    description: foundProduct.description || '',
    fullDescription: foundProduct.fullDescription || foundProduct.description || '',
    images: foundProduct.images || [foundProduct.image].filter(Boolean), // Ensure images array exists
    price: foundProduct.price || 'Contact for Price',
  } : null;

  if (!product) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading, serif)' }}>
                Product Not Found
              </h1>
              <p className="text-base sm:text-xl text-foreground/70 mb-8 leading-relaxed">
                Sorry, we couldn't find the product you're looking for. It may have been removed or the product ID might be incorrect.
              </p>
              
                <div className="bg-muted p-5 sm:p-8 rounded-sm mb-10">
                <p className="text-foreground/80 mb-4">
                  <span className="font-semibold text-foreground">Product ID:</span> {params.id}
                </p>
                <p className="text-sm text-foreground/60">
                  If you believe this is an error, please contact our customer service team at <a href="tel:+919758186776" className="text-primary hover:text-primary/80 transition-colors font-semibold">+91 9758186776</a>
                </p>
              </div>

              <div className="space-y-4 mb-10">
                <h2 className="text-2xl font-semibold text-foreground mb-6">What would you like to do?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MotionButton asChild className="w-full min-w-0">
                    <Link href="/products">Browse All Products</Link>
                  </MotionButton>
                  <MotionButton asChild variant="outline" className="w-full min-w-0">
                    <Link href="/about">Learn About Us</Link>
                  </MotionButton>
                  <MotionButton asChild variant="ghost" className="w-full min-w-0">
                    <Link href="/contact">Get in Touch</Link>
                  </MotionButton>
                </div>
              </div>

              <div className="border-t border-border pt-10">
                <h3 className="text-lg font-semibold text-foreground mb-4">Featured Products</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map((id) => {
                    const prod = defaultProducts[id];
                    if (!prod) return null;
                    return (
                      <Link key={id} href={`/products/${id}`} className="group cursor-pointer">
                        <div className="relative h-48 rounded-sm overflow-hidden mb-3 bg-muted">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            width={300}
                            height={192}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {prod.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">{prod.category}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 sm:mb-8 text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
            <Link href="/products" className="text-primary hover:text-primary/80">
              Products
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground truncate">{product.name}</span>
          </div>

          {/* Product Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div>
              <ProductImageGallery product={product} />
            </div>

            {/* Details */}
            <div>
              <p className="text-accent text-sm font-semibold tracking-widest mb-4 uppercase">
                {product.category}
              </p>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--font-heading, serif)' }}
              >
                {product.name}
              </h1>

              <p className="text-foreground/80 text-base sm:text-lg mb-8 leading-relaxed">
                {product.fullDescription || product.description}
              </p>

              {/* Product Details Section */}
              <div className="mb-10">
                <h3 className="font-semibold text-foreground mb-4 text-xl">Product Details</h3>
                {product.price && (
                  <div className="mb-6">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                  </div>
                )}
                <ul className="space-y-3">
                  {product.details && product.details.length > 0 ? (
                    product.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/70">
                        <span className="text-accent text-xl leading-none mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-start gap-3 text-foreground/70">
                        <span className="text-accent text-xl leading-none mt-1">•</span>
                        <span>Premium quality construction</span>
                      </li>
                      <li className="flex items-start gap-3 text-foreground/70">
                        <span className="text-accent text-xl leading-none mt-1">•</span>
                        <span>Handcrafted finish</span>
                      </li>
                      <li className="flex items-start gap-3 text-foreground/70">
                        <span className="text-accent text-xl leading-none mt-1">•</span>
                        <span>Customizable options available</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* CTA */}
              <div className="border-t border-border pt-8">
                <p className="text-muted-foreground text-sm mb-6">
                  Interested in this product? Get in touch to discuss customization options or place an order.
                </p>
                <MotionButton asChild>
                  <Link href="/contact">Contact for Order</Link>
                </MotionButton>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 sm:mt-20 border-t border-border pt-12 sm:pt-20">
            <h2
              className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-heading, serif)' }}
            >
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {(() => {
                // Get related products from both context and default products
                const allRelatedProducts = [];
                
                // Add context products (excluding current)
                contextProducts.forEach(p => {
                  if (p.id !== productId) {
                    allRelatedProducts.push(p);
                  }
                });
                
                // Add default products (excluding current)
                Object.entries(defaultProducts).forEach(([id, prod]) => {
                  if (parseInt(id) !== productId && !allRelatedProducts.find(p => p.id === parseInt(id))) {
                    allRelatedProducts.push({ ...prod, id: parseInt(id) });
                  }
                });
                
                // Take first 4 related products
                return allRelatedProducts.slice(0, 4).map((relatedProduct) => (
                  <div key={relatedProduct.id} className="group">
                    <div className="relative h-48 rounded-sm overflow-hidden mb-4 bg-muted">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        width={300}
                        height={192}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3
                      className="text-lg font-bold text-foreground mb-2"
                      style={{ fontFamily: 'var(--font-heading, serif)' }}
                    >
                      {relatedProduct.name}
                    </h3>
                    {relatedProduct.price && (
                      <p className="text-primary font-semibold mb-2">{relatedProduct.price}</p>
                    )}
                    <Link
                      href={`/products/${relatedProduct.id}`}
                      className="inline-block text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
                    >
                      View →
                    </Link>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
