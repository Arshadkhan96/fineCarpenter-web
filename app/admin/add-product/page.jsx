'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/app/admin-context';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Upload } from 'lucide-react';

const categories = ['Chair', 'Table', 'Door', 'Almirah', 'Kitchen', 'Custom Work'];

export default function AddProductPage() {
  const router = useRouter();
  const { isAdmin, addProduct } = useAdmin();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Chair',
    images: ['', '', ''], // Main image + 2 additional images
  });
  const [previews, setPreviews] = useState([null, null, null]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Redirect if not admin
  if (!isAdmin) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Access Denied</h1>
            <p className="text-foreground/70 text-lg">You must be logged in as admin to access this page.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPreviews = [...previews];
        const newImages = [...formData.images];
        newPreviews[index] = reader.result;
        newImages[index] = reader.result;
        setPreviews(newPreviews);
        setFormData({ ...formData, images: newImages });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageRemove = (index) => {
    const newPreviews = [...previews];
    const newImages = [...formData.images];
    newPreviews[index] = null;
    newImages[index] = '';
    setPreviews(newPreviews);
    setFormData({ ...formData, images: newImages });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form
    if (!formData.name || !formData.description || !formData.images[0]) {
      alert('Please fill in all required fields and upload at least the main image');
      setLoading(false);
      return;
    }

    setTimeout(() => {
      // Add product to context - include all images but only use first as main image
      addProduct({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        image: formData.images[0], // Main image for display
        images: formData.images.filter(img => img !== ''), // All non-empty images for storage
      });

      setSuccess(true);
      setLoading(false);

      // Redirect after 1.5 seconds
      setTimeout(() => {
        router.push('/products');
      }, 1500);
    }, 500);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading, serif)' }}
            >
              Add New Product
            </h1>
            <p className="text-muted-foreground text-lg">
              Create and add a new product to your catalog.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Uploads */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Product Images
              </label>
              <div className="space-y-4">
                {['Main Image (Required)', 'Additional Image 1 (Optional)', 'Additional Image 2 (Optional)'].map((label, index) => (
                  <div key={index} className="relative">
                    {previews[index] ? (
                      <div className="relative h-48 rounded-sm overflow-hidden bg-muted">
                        <img
                          src={previews[index]}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleImageRemove(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-sm text-sm font-medium hover:bg-red-600 transition-colors"
                        >
                          Remove
                        </button>
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-sm text-xs">
                          {label.split(' ')[0]} {index + 1}
                        </div>
                      </div>
                    ) : (
                      <label className="block border-2 border-dashed border-border rounded-sm p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                        <Upload className="mx-auto mb-2 text-muted-foreground" size={24} />
                        <p className="text-foreground font-medium mb-1">{label}</p>
                        <p className="text-muted-foreground text-sm">Drag and drop or click to select</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, index)}
                          className="hidden"
                          required={index === 0}
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Product Name */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Premium Wooden Chair"
                className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your product in detail..."
                rows="5"
                className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                required
              />
            </div>

            {/* Success Message */}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-sm">
                <p className="text-green-700 font-medium">✓ Product added successfully!</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Adding Product...' : 'Add Product'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
