'use client';

import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';

export function EditProductModal({ product, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Chair',
    price: '',
    details: '',
    images: ['', '', ''],
  });
  const [previews, setPreviews] = useState([null, null, null]);
  const [loading, setLoading] = useState(false);

  // Update form data when product changes
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        category: product.category || 'Chair',
        price: product.price || '',
        details: product.details?.join('\n') || '',
        images: product.images || ['', '', ''],
      });
      setPreviews(product.images || [null, null, null]);
    }
  }, [product]);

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

    const updatedProduct = {
      ...formData,
      details: formData.details.split('\n').filter(detail => detail.trim()),
      image: formData.images[0] || product.image,
      images: formData.images.filter(img => img !== ''),
    };

    setTimeout(() => {
      onSave(product.id, updatedProduct);
      setLoading(false);
      onClose();
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">Edit Product</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-sm transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Image Uploads */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Product Images
            </label>
            <div className="space-y-4">
              {['Main Image', 'Additional Image 1', 'Additional Image 2'].map((label, index) => (
                <div key={index} className="relative">
                  {previews[index] ? (
                    <div className="relative h-32 rounded-sm overflow-hidden bg-muted">
                      <img
                        src={previews[index]}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleImageRemove(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-sm text-xs font-medium hover:bg-red-600 transition-colors"
                      >
                        Remove
                      </button>
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-sm text-xs">
                        {label}
                      </div>
                    </div>
                  ) : (
                    <label className="block border-2 border-dashed border-border rounded-sm p-4 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                      <Upload className="mx-auto mb-2 text-muted-foreground" size={20} />
                      <p className="text-foreground font-medium text-sm">{label}</p>
                      <p className="text-muted-foreground text-xs">Click to select</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, index)}
                        className="hidden"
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
              <option value="Chair">Chair</option>
              <option value="Table">Table</option>
              <option value="Door">Door</option>
              <option value="Almirah">Almirah</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Custom Work">Custom Work</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Price
            </label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="e.g., ₹15,000 or Contact for Price"
              className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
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
              placeholder="Describe your product..."
              rows="3"
              className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              required
            />
          </div>

          {/* Details */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Product Details (one per line)
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleInputChange}
              placeholder="Enter each detail on a new line..."
              rows="4"
              className="w-full px-4 py-3 border border-border rounded-sm bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-border text-foreground rounded-sm font-semibold hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
