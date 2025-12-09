import React from 'react';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { PHONE_NUMBERS, ADDRESS, OPENING_HOURS } from '../constants';

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 font-heading">FIND US</h1>
        <p className="text-gray-400">We are always ready to serve you</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Info Column */}
        <div className="space-y-8">
            <div className="bg-brand-darker p-8 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Contact Information</h3>
                
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-1">Address</h4>
                            <p className="text-gray-400">{ADDRESS}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-1">Opening Hours</h4>
                            <p className="text-gray-400">{OPENING_HOURS}</p>
                            <p className="text-gray-500 text-sm">7 Days a Week</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-1">Delivery Numbers</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {PHONE_NUMBERS.map((num, i) => (
                                    <a key={i} href={`tel:${num}`} className="text-gray-400 hover:text-white transition-colors block">
                                        {num}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-brand-orange p-8 rounded-2xl text-brand-darker">
                <h3 className="text-2xl font-bold mb-4 font-heading">Ready to Order?</h3>
                <p className="mb-6 font-medium">Click below to start a WhatsApp chat with our order desk directly.</p>
                <a 
                    href={`https://wa.me/92${PHONE_NUMBERS[0].replace(/-/g, '').substring(1)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-darker text-white w-full py-4 rounded-lg font-bold text-center block hover:bg-black transition-colors"
                >
                    Chat on WhatsApp
                </a>
            </div>
        </div>

        {/* Map Column (Placeholder) */}
        <div className="bg-gray-800 rounded-2xl overflow-hidden h-full min-h-[400px] border border-white/10 relative group">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3378.123456789!2d74.5!3d32.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM3LCsDMwJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2s!4v1234567890" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '500px' }} 
                allowFullScreen 
                loading="lazy" 
                className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                 {/* This overlay is just to simulate the 'dummy map' requirement if iframe fails or looks plain */}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;