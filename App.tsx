
import React, { useState } from 'react';
import * as RouterDOM from 'react-router-dom';
import { Menu, X, Phone, ShoppingBag, MapPin, Facebook, Instagram, Video, Home as HomeIcon, Utensils, Tag } from 'lucide-react';
import { AnimatePresence, motion as MotionOriginal } from 'framer-motion';

// Pages
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import DealsPage from './pages/DealsPage';
import VideosPage from './pages/VideosPage';
import ContactPage from './pages/ContactPage';

// Context
import { CartProvider, useCart } from './context/CartContext';
import CartDrawer from './components/CartDrawer';

// Components
import { PHONE_NUMBERS } from './constants';

// Fix missing types for react-router-dom
const { HashRouter: Router, Routes, Route, useLocation } = RouterDOM as any;
// Fix missing types for framer-motion
const motion = MotionOriginal as any;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { cartCount, setIsOpen: setIsCartOpen } = useCart();

  const navItems = [
    { path: '/', label: 'Home', icon: <HomeIcon size={18} /> },
    { path: '/menu', label: 'Menu', icon: <Utensils size={18} /> },
    { path: '/deals', label: 'Deals', icon: <Tag size={18} /> },
    { path: '/videos', label: 'Videos', icon: <Video size={18} /> },
    { path: '/contact', label: 'Contact', icon: <Phone size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-brand-darker/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
             <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-brand-darker font-bold text-xl">
                AFC
             </div>
             <div>
               <h1 className="text-xl font-bold tracking-wider text-white">AFC <span className="text-brand-orange">PIZZA SHOP</span></h1>
               <p className="text-xs text-gray-400 -mt-1">Brand of Bajwat</p>
             </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    isActive(item.path)
                      ? 'bg-brand-orange text-black'
                      : 'text-gray-300 hover:text-brand-orange hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Cart Button */}
             <button 
               onClick={() => setIsCartOpen(true)}
               className="relative p-2 text-white hover:text-brand-orange transition-colors"
             >
                <ShoppingBag size={24} />
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-brand-red text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-darker">
                        {cartCount}
                    </span>
                )}
             </button>
             
             {/* Mobile Menu Button */}
             <div className="-mr-2 flex md:hidden">
                <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
             </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-darker border-b border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-4 rounded-md text-base font-medium border-l-4 ${
                     isActive(item.path)
                      ? 'border-brand-orange bg-white/5 text-white'
                      : 'border-transparent text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-darker border-t border-white/10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">AFC PIZZA SHOP</h3>
            <p className="text-gray-400 mb-4">Taste that unites the community. Serving fresh, hot, and delicious fast food until late night.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-orange"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#/" className="hover:text-brand-orange">Home</a></li>
              <li><a href="#/menu" className="hover:text-brand-orange">Full Menu</a></li>
              <li><a href="#/deals" className="hover:text-brand-orange">Special Deals</a></li>
              <li><a href="#/contact" className="hover:text-brand-orange">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Order Now</h3>
            <div className="space-y-3">
              {PHONE_NUMBERS.slice(0, 2).map((num, idx) => (
                 <a key={idx} href={`tel:${num}`} className="flex items-center gap-2 text-gray-400 hover:text-brand-orange">
                   <Phone size={16} /> {num}
                 </a>
              ))}
              <p className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} /> Malak Shoping Center Main Bazar
              </p>
              <a 
                href={`https://wa.me/92${PHONE_NUMBERS[0].replace(/-/g, '').substring(1)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-700 transition"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} AFC Pizza Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const WhatsAppFloat = () => {
    const { setIsOpen, cartCount } = useCart();
    
    // If cart has items, this button opens the cart. If not, it opens direct WhatsApp chat.
    if (cartCount > 0) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-brand-orange hover:bg-white hover:text-brand-darker text-black p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110"
                aria-label="View Cart"
            >
                <div className="flex items-center gap-2">
                    <ShoppingBag size={24} />
                    <span className="font-bold hidden md:inline">View Cart ({cartCount})</span>
                </div>
            </button>
        )
    }

    return (
        <a 
            href={`https://wa.me/92${PHONE_NUMBERS[0].replace(/-/g, '').substring(1)}?text=Hi, I would like to place an order.`}
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110"
            aria-label="Order on WhatsApp"
        >
            <div className="flex items-center gap-2">
                <Phone size={24} />
                <span className="font-bold hidden md:inline">Order Now</span>
            </div>
        </a>
    )
}

const App = () => {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-brand-dark flex flex-col">
          <Navbar />
          <CartDrawer />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/deals" element={<DealsPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
