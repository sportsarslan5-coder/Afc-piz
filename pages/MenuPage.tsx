
import React, { useState } from 'react';
import { MENU_ITEMS, MENU_SCANS } from '../constants';
import MenuCard from '../components/MenuCard';
import { motion as MotionOriginal, AnimatePresence } from 'framer-motion';
import { Image, FileText, ZoomIn, X } from 'lucide-react';

// Fix missing types for framer-motion
const motion = MotionOriginal as any;

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'digital' | 'scanned'>('digital');
  const [selectedScan, setSelectedScan] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'pizza', label: 'Pizzas' },
    { id: 'burger', label: 'Burgers' },
    { id: 'shawarma', label: 'Shawarma' },
    { id: 'starter', label: 'Starters' },
    { id: 'wings', label: 'Wings' },
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-2 font-heading">OUR MENU</h1>
        <p className="text-gray-400">Discover our wide range of delicious food</p>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-center mb-8">
        <div className="bg-white/5 p-1 rounded-full flex">
          <button
            onClick={() => setViewMode('digital')}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${
              viewMode === 'digital' 
                ? 'bg-brand-orange text-black shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileText size={18} /> Digital Menu
          </button>
          <button
            onClick={() => setViewMode('scanned')}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${
              viewMode === 'scanned' 
                ? 'bg-brand-orange text-black shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Image size={18} /> Original Menu
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'digital' ? (
          <motion.div
            key="digital"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-brand-orange text-brand-darker scale-105 shadow-lg shadow-orange-500/20'
                      : 'bg-brand-darker border border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Items Grid */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredItems.map(item => (
                <MenuCard key={item.id} item={item} />
              ))}
            </motion.div>

            {filteredItems.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                No items found in this category.
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="scanned"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="text-center max-w-2xl mx-auto mb-4">
              <p className="text-gray-300">
                Tap on any menu page to view it in full size.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {MENU_SCANS.map((scan) => (
                <motion.div 
                  key={scan.id} 
                  className="bg-brand-darker p-2 rounded-xl shadow-2xl cursor-pointer group relative border border-white/10 hover:border-brand-orange/50 transition-colors"
                  onClick={() => setSelectedScan(scan.url)}
                  whileHover={{ y: -5 }}
                >
                   <div className="relative overflow-hidden rounded-lg">
                     <img 
                      src={scan.url} 
                      alt={scan.alt}
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                     />
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-brand-orange text-black px-4 py-2 rounded-full font-bold flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform">
                            <ZoomIn size={20} /> Zoom In
                        </div>
                     </div>
                   </div>
                   <div className="mt-4 text-center">
                     <h3 className="text-white font-bold font-heading text-xl">{scan.title}</h3>
                   </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedScan && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedScan(null)}
            >
                <button 
                    className="absolute top-4 right-4 text-white hover:text-brand-orange transition-colors"
                    onClick={() => setSelectedScan(null)}
                >
                    <X size={40} />
                </button>
                <motion.img 
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.9 }}
                    src={selectedScan} 
                    alt="Full Size Menu" 
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                    onClick={(e) => e.stopPropagation()} // Prevent close on image click
                />
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MenuPage;
