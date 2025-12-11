
import React, { useState } from 'react';
import { Play, Plus, ShoppingBag } from 'lucide-react';
import { MenuItem, PriceVariant } from '../types';
import { motion as MotionOriginal } from 'framer-motion';
import { useCart } from '../context/CartContext';

// Fix missing types for framer-motion
const motion = MotionOriginal as any;

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<PriceVariant | undefined>(
    item.variants ? item.variants[0] : undefined
  );

  // Helper to determine display price
  const displayPrice = selectedVariant 
    ? selectedVariant.price 
    : item.price || 0;

  const handleAddToCart = () => {
    addToCart(item, selectedVariant);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-brand-darker rounded-xl overflow-hidden border border-white/5 hover:border-brand-orange/50 transition-colors group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        {item.isPopular && (
          <div className="absolute top-2 right-2 bg-brand-orange text-black text-xs font-bold px-2 py-1 rounded-sm uppercase">
            Popular
          </div>
        )}
        {item.videoUrl && (
          <div className="absolute bottom-2 right-2">
            <a href="#/videos" className="bg-black/70 hover:bg-brand-orange text-white hover:text-black p-2 rounded-full flex items-center transition-colors">
              <Play size={16} fill="currentColor" />
            </a>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-white leading-tight">{item.name}</h3>
            <span className="text-brand-orange font-bold whitespace-nowrap">
                Rs. {displayPrice}
            </span>
        </div>
        
        {item.description && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
        )}

        {/* Variants Selection */}
        {item.variants && (
            <div className="mb-4">
                <label className="text-xs text-gray-500 uppercase font-bold mb-2 block">Select Size</label>
                <div className="flex flex-wrap gap-2">
                    {item.variants.map((v, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedVariant(v)}
                            className={`px-2 py-1 text-xs rounded border transition-colors ${
                                selectedVariant === v
                                    ? 'bg-brand-orange text-black border-brand-orange font-bold'
                                    : 'bg-transparent text-gray-400 border-white/20 hover:border-white'
                            }`}
                        >
                            {v.label}
                        </button>
                    ))}
                </div>
            </div>
        )}
        
        <button 
          onClick={handleAddToCart}
          className="w-full mt-auto bg-white/10 hover:bg-brand-orange text-white hover:text-black font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2 group-hover:bg-brand-orange group-hover:text-black"
        >
          <Plus size={18} /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default MenuCard;
