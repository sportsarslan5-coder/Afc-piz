import React, { useState } from 'react';
import { DEALS } from '../constants';
import { motion as MotionOriginal } from 'framer-motion';
import OrderModal from '../components/OrderModal';
import { ShoppingBag } from 'lucide-react';

// Fix missing types for framer-motion
const motion = MotionOriginal as any;

const DealsPage = () => {
  const [selectedDeal, setSelectedDeal] = useState<{name: string, price: number} | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 font-heading text-brand-orange">HOT DEALS</h1>
        <p className="text-gray-400">Best value combos for you and your family</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DEALS.map((deal, index) => (
          <motion.div
            key={deal.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-brand-darker rounded-xl border border-white/5 overflow-hidden flex flex-col group hover:border-brand-orange/50 transition-colors"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={deal.image} 
                alt={deal.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute top-0 right-0 bg-brand-orange text-brand-darker font-bold px-4 py-2 rounded-bl-xl text-lg">
                Rs. {deal.price}
              </div>
              <div className="absolute top-0 left-0 bg-black/60 text-white font-bold px-3 py-1 rounded-br-lg backdrop-blur-sm">
                {deal.name}
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">{deal.description}</p>
              </div>
              
              <button 
                onClick={() => setSelectedDeal({ name: deal.name, price: deal.price })}
                className="w-full flex items-center justify-center gap-2 bg-brand-light/10 hover:bg-brand-orange hover:text-brand-darker text-white py-3 rounded-lg font-bold transition-all"
              >
                <ShoppingBag size={18} /> Order This Deal
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <OrderModal 
        isOpen={!!selectedDeal}
        onClose={() => setSelectedDeal(null)}
        itemName={selectedDeal?.name || ''}
        itemPrice={selectedDeal?.price || 0}
      />
    </div>
  );
};

export default DealsPage;