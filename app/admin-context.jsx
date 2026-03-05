'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { baseProducts } from '@/app/data/products';

const AdminContext = createContext();

const normalizeCategoryName = (category) => {
  const categoryMap = {
    Furniture: 'Custom Work',
    Almira: 'Almirah',
    'Window Design': 'Custom Work',
    'Interior Design': 'Custom Work',
    'Door Design': 'Door',
    'Exterior Design': 'Custom Work',
    Interior: 'Custom Work',
  };

  return categoryMap[category] || category || 'Custom Work';
};

const normalizeProductCategory = (product) => ({
  ...product,
  category: normalizeCategoryName(product.category),
});

export function AdminProvider({ children }) {
  const isAdmin = false;
  const [products, setProducts] = useState(baseProducts);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('fineCarpenterProducts');
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts).map(normalizeProductCategory);
        // Load images from sessionStorage and merge with product data
        const productsWithImages = loadImagesFromSessionStorage(parsedProducts);
        // Merge base products with localStorage products
        const mergedProducts = [...baseProducts];
        productsWithImages.forEach(product => {
          if (!mergedProducts.find(p => p.id === product.id)) {
            mergedProducts.push(product);
          }
        });
        setProducts(mergedProducts);
      } catch (error) {
        console.error('Failed to parse saved products:', error);
      }
    }
  }, []);

  const login = () => false;
  const logout = () => {};

  // Helper function to remove image data for localStorage storage
  const stripImagesForStorage = (products) => {
    return products.map(product => {
      const { images, ...productWithoutImages } = product;
      return productWithoutImages;
    });
  };

  // Session storage for images (cleared when browser closes)
  const saveImagesToSessionStorage = (products) => {
    const imagesData = products.map(product => ({
      id: product.id,
      images: product.images || []
    }));
    sessionStorage.setItem('fineCarpenterProductImages', JSON.stringify(imagesData));
  };

  const loadImagesFromSessionStorage = (products) => {
    const savedImages = sessionStorage.getItem('fineCarpenterProductImages');
    if (savedImages) {
      try {
        const imagesData = JSON.parse(savedImages);
        return products.map(product => {
          const imageData = imagesData.find(img => img.id === product.id);
          return imageData ? { ...product, images: imageData.images } : product;
        });
      } catch (error) {
        console.error('Failed to parse saved images:', error);
      }
    }
    return products;
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      category: normalizeCategoryName(product.category),
      id: Date.now(),
      fullDescription: product.description, // Add fullDescription field
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    // Save to localStorage without image data to avoid quota exceeded error
    const productsForStorage = stripImagesForStorage(updatedProducts);
    localStorage.setItem('fineCarpenterProducts', JSON.stringify(productsForStorage));
    // Save images to sessionStorage (cleared on browser close)
    saveImagesToSessionStorage(updatedProducts);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    const updatedProducts = products.map(p => 
      p.id === id ? normalizeProductCategory({ ...p, ...updates }) : p
    );
    setProducts(updatedProducts);
    // Save to localStorage without image data to avoid quota exceeded error
    const productsForStorage = stripImagesForStorage(updatedProducts);
    localStorage.setItem('fineCarpenterProducts', JSON.stringify(productsForStorage));
    // Save images to sessionStorage (cleared on browser close)
    saveImagesToSessionStorage(updatedProducts);
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter(p => p.id !== id);
    setProducts(updatedProducts);
    // Save to localStorage without image data to avoid quota exceeded error
    const productsForStorage = stripImagesForStorage(updatedProducts);
    localStorage.setItem('fineCarpenterProducts', JSON.stringify(productsForStorage));
    // Save images to sessionStorage (cleared on browser close)
    saveImagesToSessionStorage(updatedProducts);
  };

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout, products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
}
