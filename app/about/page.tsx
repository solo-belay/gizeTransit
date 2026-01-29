'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const timelineData = [
  {
    year: '2018',
    title: 'Foundation',
    description: 'Wow Cosmo was founded with a vision to revolutionize luxury fashion.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
  },
  {
    year: '2019',
    title: 'First Collection',
    description: 'Launched our debut collection at Paris Fashion Week, receiving critical acclaim.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
  },
  {
    year: '2021',
    title: 'Global Expansion',
    description: 'Opened flagship stores in New York, London, and Tokyo.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
  },
  {
    year: '2024',
    title: 'Sustainability Initiative',
    description: 'Committed to 100% sustainable materials and carbon-neutral operations.',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
  },
];

const values = [
  { icon: '✨', title: 'Excellence', desc: 'Uncompromising quality in every detail' },
  { icon: '🌿', title: 'Sustainability', desc: 'Committed to environmental responsibility' },
  { icon: '👥', title: 'Inclusivity', desc: 'Fashion for everyone, everywhere' },
  { icon: '💖', title: 'Innovation', desc: 'Pushing boundaries in design' },
];

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-gray-400 text-xl">A Journey of Elegance</p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-800 rounded-lg p-8 mb-16 text-center"
        >
          <div className="text-5xl mb-4">💎</div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            To create timeless fashion pieces that empower individuals to express 
            their unique style while maintaining the highest standards of quality 
            and sustainability. We believe fashion should be both beautiful and 
            responsible.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Journey</h2>
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
              >
                <div className="flex-1">
                  <div className="bg-pink-500 text-white px-4 py-2 rounded-full inline-block mb-4">
                    {item.year}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                <div className="flex-1 relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-lg p-6 text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

