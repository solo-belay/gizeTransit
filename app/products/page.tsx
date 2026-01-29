'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Elegant Evening Gown',
    price: '$299',
    category: 'Evening Wear',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
    description: 'A stunning floor-length gown perfect for special occasions.',
  },
  {
    id: 2,
    name: 'Classic Blazer Set',
    price: '$189',
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
    description: 'Sophisticated blazer and trouser combination for the modern professional.',
  },
  {
    id: 3,
    name: 'Designer Handbag',
    price: '$249',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400',
    description: 'Luxury leather handbag with elegant detailing.',
  },
  {
    id: 4,
    name: 'Silk Scarf Collection',
    price: '$89',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=400',
    description: 'Premium silk scarves in various patterns and colors.',
  },
  {
    id: 5,
    name: 'Summer Dress',
    price: '$159',
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    description: 'Light and airy dress perfect for warm weather.',
  },
  {
    id: 6,
    name: 'Formal Suit',
    price: '$349',
    category: 'Formal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    description: 'Tailored suit for business and formal events.',
  },
];

const categories = ['All', 'Evening Wear', 'Casual', 'Formal', 'Accessories'];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-gray-400 text-xl">Discover Luxury Fashion</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                selectedCategory === category
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform"
            >
              <div className="relative h-64">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-pink-500 text-sm font-semibold uppercase">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold mt-2 mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-pink-500 text-2xl font-bold">{product.price}</span>
                  <button className="px-4 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

