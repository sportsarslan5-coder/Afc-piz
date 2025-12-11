
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OrderModal from './OrderModal';

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-darker border-l border-white/10 shadow-2xl z-[70] flex flex-col"
            >
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-brand-dark">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-brand-orange" />
                  <h2 className="text-xl font-bold text-white font-heading">Your Order</h2>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                    <ShoppingBag size={48} opacity={0.3} />
                    <p>Your cart is empty</p>
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="text-brand-orange hover:underline font-bold"
                    >
                      Start Ordering
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.cartId} className="bg-white/5 rounded-lg p-3 flex gap-3 border border-white/5">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-white text-sm line-clamp-1">{item.name}</h4>
                          {item.variantLabel && (
                            <span className="text-xs text-brand-orange">{item.variantLabel}</span>
                          )}
                          <p className="text-gray-300 text-sm font-medium">Rs. {item.price * item.quantity}</p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-black/40 rounded-lg px-2 py-1">
                            <button 
                              onClick={() => item.quantity > 1 ? updateQuantity(item.cartId, -1) : removeFromCart(item.cartId)}
                              className="text-gray-400 hover:text-white"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.cartId, 1)}
                              className="text-gray-400 hover:text-white"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.cartId)}
                            className="text-red-500/70 hover:text-red-500 p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-4 bg-brand-dark border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span className="text-gray-400">Total</span>
                    <span className="text-brand-orange">Rs. {cartTotal}</span>
                  </div>
                  <button 
                    onClick={() => {
                        setIsOpen(false);
                        setIsCheckoutOpen(true);
                    }}
                    className="w-full bg-brand-orange text-brand-darker font-bold py-3 rounded-lg hover:bg-white transition-colors"
                  >
                    Checkout on WhatsApp
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <OrderModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        isCartCheckout={true}
      />
    </>
  );
};

export default CartDrawer;
