import React, { useState } from 'react';
import { X, MapPin, Home, Phone, Send } from 'lucide-react';
import { motion as MotionOriginal, AnimatePresence } from 'framer-motion';
import { PHONE_NUMBERS } from '../constants';

const motion = MotionOriginal as any;

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemPrice: string | number;
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, itemName, itemPrice }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    village: '',
    houseNo: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the phone number (remove dashes, ensure international format)
    const restaurantNumber = PHONE_NUMBERS[0].replace(/-/g, '').replace(/^0/, '92');
    
    const message = `*NEW ORDER ALERT* 🛒%0A%0A` +
      `*Item:* ${itemName}%0A` +
      `*Price:* Rs. ${itemPrice}%0A%0A` +
      `*Delivery Details:* 📍%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*City:* ${formData.city}%0A` +
      `*Village/Area:* ${formData.village}%0A` +
      `*House No:* ${formData.houseNo}%0A`;

    const whatsappUrl = `https://wa.me/${restaurantNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative bg-brand-darker border border-brand-orange/20 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-orange/10 p-4 border-b border-white/10 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-brand-orange font-heading">Complete Your Order</h3>
                <p className="text-xs text-gray-400">{itemName}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Your Name</label>
                <input 
                  required
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-brand-orange focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">WhatsApp Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 text-gray-500" size={18} />
                  <input 
                    required
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0300-1234567"
                    className="w-full bg-black/30 border border-white/10 rounded-lg p-3 pl-10 text-white focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-500" size={18} />
                    <input 
                      required
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Sialkot"
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 pl-10 text-white focus:border-brand-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Village / Area</label>
                  <input 
                    required
                    type="text" 
                    name="village"
                    value={formData.village}
                    onChange={handleChange}
                    placeholder="Neighborhood"
                    className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">House No / Landmark</label>
                <div className="relative">
                  <Home className="absolute left-3 top-3 text-gray-500" size={18} />
                  <input 
                    required
                    type="text" 
                    name="houseNo"
                    value={formData.houseNo}
                    onChange={handleChange}
                    placeholder="House number or nearby landmark"
                    className="w-full bg-black/30 border border-white/10 rounded-lg p-3 pl-10 text-white focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-orange text-brand-darker font-bold py-4 rounded-lg mt-6 hover:bg-white hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} /> Place Order on WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OrderModal;