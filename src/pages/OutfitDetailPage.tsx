import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Share2, Bookmark, Sparkles } from 'lucide-react';
import { OUTFITS } from '@/src/constants';

export const OutfitDetailPage = () => {
  const { id } = useParams();
  const outfit = OUTFITS.find(o => o.id === id) || OUTFITS[0];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex items-center gap-2">
        <Link to="/wardrobe" className="flex items-center text-primary font-semibold hover:gap-1 transition-all">
          <ChevronLeft className="w-5 h-5" />
          <span className="font-label uppercase tracking-widest text-xs">Back to Wardrobe</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 relative group">
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm">
            <img 
              alt={outfit.name} 
              className="w-full h-auto object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700" 
              src={outfit.image} 
            />
          </div>
          <div className="absolute bottom-6 left-6 bg-surface/80 backdrop-blur-xl p-6 rounded-lg shadow-xl max-w-xs border border-white/20">
            <h2 className="font-headline text-2xl text-on-background font-bold mb-1 italic">Sunset Heritage</h2>
            <p className="text-sm font-body text-on-surface-variant leading-relaxed">{outfit.description}</p>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-label uppercase tracking-tighter text-[10px] text-tertiary font-extrabold bg-tertiary-container/20 px-3 py-1 rounded-full">Curated by AI Muse</span>
                <h1 className="font-headline text-4xl text-on-background mt-3 leading-tight">{outfit.name}</h1>
              </div>
              <button className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-highest transition-colors">
                <Share2 className="text-primary w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-label uppercase tracking-widest text-xs text-outline font-bold">Ensemble Components</h3>
            <div className="grid grid-cols-1 gap-4">
              {outfit.items.length > 0 ? outfit.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-variant shrink-0">
                    <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                  </div>
                  <div className="flex-grow">
                    <p className="font-label uppercase tracking-tighter text-[10px] text-primary">{item.category}</p>
                    <h4 className="font-headline text-lg">{item.name}</h4>
                    <p className="text-xs text-on-surface-variant font-body">Regular Fit</p>
                  </div>
                </div>
              )) : (
                <p className="text-on-surface-variant italic text-sm">Components details coming soon...</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex-1 bg-gradient-to-r from-primary to-primary-container text-white py-4 px-8 rounded-full font-label uppercase tracking-widest text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Recreate Look
            </button>
            <button className="flex-1 border-2 border-primary text-primary py-4 px-8 rounded-full font-label uppercase tracking-widest text-xs font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
              <Bookmark className="w-4 h-4" />
              Save Outfit
            </button>
          </div>

          <div className="p-6 bg-surface-container-high rounded-xl border-l-4 border-primary">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="text-primary w-5 h-5" />
              <h5 className="font-label uppercase tracking-widest text-xs font-extrabold text-primary">Stylist's Recommendation</h5>
            </div>
            <p className="text-sm font-body leading-relaxed text-on-surface">"The juxtaposition of linen and silk creates a rich tactile contrast. Add a gold timepiece to elevate this from casual-day to luxury-evening effortlessly."</p>
          </div>
        </div>
      </div>
    </div>
  );
};
