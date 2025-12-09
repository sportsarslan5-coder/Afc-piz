
import React from 'react';
import { motion as MotionOriginal } from 'framer-motion';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';
import * as RouterDOM from 'react-router-dom';
import { MENU_ITEMS, DEALS } from '../constants';
import MenuCard from '../components/MenuCard';

// Fix missing types
const { Link } = RouterDOM as any;
const motion = MotionOriginal as any;

const HomePage = () => {
  const featuredItems = MENU_ITEMS.filter(item => item.isPopular).slice(0, 3);

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=1920" 
            alt="Delicious Pizza Feast" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-orange font-bold tracking-widest uppercase mb-4 block">Welcome to Community Bites</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-heading">
              TASTE THAT <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-red-600">UNITES US</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Experience the best fast food in Bajwat. From cheesy pizzas to crispy zingers, we serve happiness in every bite.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/menu" className="bg-brand-orange text-brand-darker px-8 py-3 rounded-full font-bold text-lg hover:bg-white transition-colors flex items-center gap-2">
                View Menu <ArrowRight size={20} />
              </Link>
              <Link to="/deals" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-brand-darker transition-colors">
                Hot Deals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Strip */}
      <div className="bg-brand-darker py-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2 text-gray-300">
                <Clock className="text-brand-orange" size={32} />
                <h3 className="font-bold text-white text-lg">Open Late</h3>
                <p>Serving you from 10:00 AM to 01:00 AM daily</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-gray-300">
                <Star className="text-brand-orange" size={32} />
                <h3 className="font-bold text-white text-lg">Quality Food</h3>
                <p>Fresh ingredients and signature recipes</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-gray-300">
                <Truck className="text-brand-orange" size={32} />
                <h3 className="font-bold text-white text-lg">Community Focus</h3>
                <p>The favorite taste of Bajwat</p>
            </div>
        </div>
      </div>

      {/* Popular Items */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-8">
            <div>
                <span className="text-brand-orange font-bold uppercase text-sm">Customer Favorites</span>
                <h2 className="text-3xl font-bold text-white font-heading">Popular Bites</h2>
            </div>
            <Link to="/menu" className="text-gray-400 hover:text-brand-orange flex items-center gap-1 text-sm font-medium">
                View All <ArrowRight size={16} />
            </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredItems.map(item => (
                <MenuCard key={item.id} item={item} />
            ))}
        </div>
      </section>

      {/* Deal Banner */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="relative rounded-2xl overflow-hidden bg-brand-red h-64 md:h-80 flex items-center">
             <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-40" />
             <div className="relative z-10 p-8 md:p-12">
                 <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">SUPER FAMILY DEAL</h2>
                 <p className="text-xl text-gray-100 mb-6 max-w-lg">Get 2 Medium Pizzas + 1.5 Liter Drink for just Rs. 2399</p>
                 <Link to="/deals" className="bg-white text-brand-red px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block">
                    Order Deal 7
                 </Link>
             </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
