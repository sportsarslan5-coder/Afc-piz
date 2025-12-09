import React from 'react';
import { VIDEOS } from '../constants';
import { Play } from 'lucide-react';

const VideosPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 font-heading">KITCHEN CAMS</h1>
        <p className="text-gray-400">See how we prepare your food with love and hygiene</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VIDEOS.map(video => (
          <div key={video.id} className="bg-brand-darker rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="aspect-w-16 aspect-h-9 relative group">
                {/* 
                  Using an iframe for demonstration. 
                  In a real scenario, this would be an HTML5 video tag or a YouTube Embed 
                */}
                <iframe 
                    width="100%" 
                    height="315" 
                    src={video.videoUrl} 
                    title={video.title} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-64 md:h-80 object-cover"
                ></iframe>
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 font-heading">{video.title}</h3>
                <p className="text-gray-400">{video.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-white/5 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-brand-orange mb-4">Have a video review?</h2>
          <p className="text-gray-300 mb-6">Tag us on social media or send us your video enjoying our food to get featured here!</p>
          <button className="bg-transparent border border-brand-orange text-brand-orange px-6 py-2 rounded-full hover:bg-brand-orange hover:text-black transition-colors font-bold">
              Send via WhatsApp
          </button>
      </div>
    </div>
  );
};

export default VideosPage;