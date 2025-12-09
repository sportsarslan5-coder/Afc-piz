import React, { useState } from 'react';
import { Play, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { motion as MotionOriginal } from 'framer-motion';
import OrderModal from './OrderModal';

// Fix missing types for framer-motion
const motion = MotionOriginal as any;

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper to determine display price
  const displayPrice = item.price 
    ? item.price 
    : item.variants 
      ? Math.min(...item.variants.map(v => v.price)) 
      : 0;

  return (
    <>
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
                  {item.price ? `Rs. ${item.price}` : item.variants ? `fr Rs. ${displayPrice}` : ''}
              </span>
          </div>
          
          {item.description && (
              <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>
          )}

          {/* Variants Logic */}
          {item.variants && (
              <div className="space-y-1 mb-4 bg-white/5 p-2 rounded">
                  {item.variants.map((v, idx) => (
                      <div key={idx} className="flex justify-between text-xs text-gray-300">
                          <span>{v.label}</span>
                          <span>Rs. {v.price}</span>
                      </div>
                  ))}
              </div>
          )}
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full mt-auto bg-white/10 hover:bg-brand-orange text-white hover:text-black font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag size={16} /> Order Now
          </button>
        </div>
      </motion.div>

      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        itemName={item.name}
        itemPrice={displayPrice}
      />
    </>
  );
};

export default MenuCard;