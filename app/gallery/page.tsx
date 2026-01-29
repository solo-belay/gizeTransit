'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  { id: 1, uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', title: 'Spring Collection' },
  { id: 2, uri: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800', title: 'Evening Elegance' },
  { id: 3, uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', title: 'Casual Chic' },
  { id: 4, uri: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800', title: 'Accessories' },
  { id: 5, uri: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800', title: 'Scarves' },
  { id: 6, uri: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', title: 'Summer Styles' },
  { id: 7, uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800', title: 'Fashion Show' },
  { id: 8, uri: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800', title: 'Design Studio' },
  { id: 9, uri: 'https://images.unsplash.com/photo-1469334031218-e382a8b516b9?w=800', title: 'Lookbook' },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="pt-20 min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Lookbook Gallery</h1>
          <p className="text-gray-400 text-xl">Explore Our Collections</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative h-64 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image.id)}
            >
              <Image
                src={image.uri}
                alt={image.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold">{image.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages.find(img => img.id === selectedImage)?.uri || ''}
                alt={galleryImages.find(img => img.id === selectedImage)?.title || ''}
                fill
                className="object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

