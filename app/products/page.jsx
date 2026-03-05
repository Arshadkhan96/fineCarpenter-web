'use client';

import { useMemo, useState } from 'react';
import { useAdmin } from '@/app/admin-context';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { EditProductModal } from '@/components/edit-product-modal';
import { MotionButton } from '@/components/ui/motion-button';

export default function ProductsPage() {
  const { products, deleteProduct, updateProduct } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [deletingId, setDeletingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const categories = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category).filter(Boolean))],
    [products]
  );

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const handleDelete = (id) => {
    setDeletingId(id);
    deleteProduct(id);
    setTimeout(() => setDeletingId(null), 300);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleSaveEdit = (id, updatedData) => {
    updateProduct(id, updatedData);
  };

  const handleCloseEdit = () => {
    setEditingProduct(null);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          {/* Header */}
          <div className="mb-12">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading, serif)' }}
            >
              Our Products
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl">
              Browse our collection of handcrafted furniture and custom woodwork pieces.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <MotionButton
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? 'solid' : 'ghost'}
                  className="min-w-[6.5rem] sm:min-w-[7.5rem] cursor-pointer"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </MotionButton>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`transition-all duration-300 ${deletingId === product.id ? 'opacity-50 scale-95' : ''}`}
              >
                <ProductCard
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
      
      {/* Edit Product Modal */}
      <EditProductModal
        product={editingProduct}
        isOpen={!!editingProduct}
        onClose={handleCloseEdit}
        onSave={handleSaveEdit}
      />
    </>
  );
}
