import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../config/firebase';
import { Product } from '../../types';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ProductForm {
  name: string;
  category: 'cow' | 'goat' | 'poultry';
  pricePerKg: number;
  stockKg: number;
  description: string;
  protein: number;
  fat: number;
  fiber: number;
}

const AddProduct: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [success, setSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductForm>();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const timestamp = Date.now();
    const fileName = `products/${timestamp}_${file.name}`;
    const imageRef = ref(storage, fileName);
    
    await uploadBytes(imageRef, file);
    return await getDownloadURL(imageRef);
  };

  const onSubmit = async (data: ProductForm) => {
    setLoading(true);
    setSuccess(false);
    
    try {
      let imageURL = '';
      if (imageFile) {
        imageURL = await uploadImage(imageFile);
      }

      const productData: Omit<Product, 'id'> = {
        name: data.name,
        category: data.category,
        pricePerKg: data.pricePerKg,
        stockKg: data.stockKg,
        description: data.description,
        nutrition: {
          protein: data.protein,
          fat: data.fat,
          fiber: data.fiber
        },
        imageURL,
        createdAt: new Date()
      };

      await addDoc(collection(db, 'products'), productData);
      
      // Reset form
      reset();
      setImageFile(null);
      setImagePreview('');
      setSuccess(true);
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Add New Product</h1>
      </div>

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          Product added successfully!
        </div>
      )}

      <div className="bg-white p-8 rounded-lg shadow-sm border">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Name *
              </label>
              <input
                {...register('name', { required: 'Product name is required' })}
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter product name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                {...register('category', { required: 'Category is required' })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select category</option>
                <option value="cow">Cow Feed</option>
                <option value="goat">Goat Feed</option>
                <option value="poultry">Poultry Feed</option>
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price per Kg (₹) *
              </label>
              <input
                {...register('pricePerKg', { 
                  required: 'Price is required',
                  min: { value: 0.01, message: 'Price must be greater than 0' }
                })}
                type="number"
                step="0.01"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter price per kg"
              />
              {errors.pricePerKg && (
                <p className="text-red-500 text-sm mt-1">{errors.pricePerKg.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stock (Kg) *
              </label>
              <input
                {...register('stockKg', { 
                  required: 'Stock is required',
                  min: { value: 0, message: 'Stock cannot be negative' }
                })}
                type="number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter stock in kg"
              />
              {errors.stockKg && (
                <p className="text-red-500 text-sm mt-1">{errors.stockKg.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Enter product description"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Nutritional Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Nutritional Information</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Protein (%) *
                </label>
                <input
                  {...register('protein', { 
                    required: 'Protein percentage is required',
                    min: { value: 0, message: 'Protein cannot be negative' },
                    max: { value: 100, message: 'Protein cannot exceed 100%' }
                  })}
                  type="number"
                  step="0.1"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Protein %"
                />
                {errors.protein && (
                  <p className="text-red-500 text-sm mt-1">{errors.protein.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fat (%) *
                </label>
                <input
                  {...register('fat', { 
                    required: 'Fat percentage is required',
                    min: { value: 0, message: 'Fat cannot be negative' },
                    max: { value: 100, message: 'Fat cannot exceed 100%' }
                  })}
                  type="number"
                  step="0.1"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Fat %"
                />
                {errors.fat && (
                  <p className="text-red-500 text-sm mt-1">{errors.fat.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fiber (%) *
                </label>
                <input
                  {...register('fiber', { 
                    required: 'Fiber percentage is required',
                    min: { value: 0, message: 'Fiber cannot be negative' },
                    max: { value: 100, message: 'Fiber cannot exceed 100%' }
                  })}
                  type="number"
                  step="0.1"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Fiber %"
                />
                {errors.fiber && (
                  <p className="text-red-500 text-sm mt-1">{errors.fiber.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="mx-auto h-48 w-auto object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview('');
                    }}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove Image
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto" />
                  <div>
                    <label className="cursor-pointer">
                      <span className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center space-x-2">
                        <Upload className="w-4 h-4" />
                        <span>Upload Image</span>
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <p className="text-gray-500 text-sm">PNG, JPG, GIF up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
          >
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;