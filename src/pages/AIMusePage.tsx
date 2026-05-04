import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { OUTFITS } from '@/src/constants';
import { Link } from 'react-router-dom';

export const AIMusePage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <section className="relative z-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="font-label uppercase tracking-widest text-xs text-primary font-bold mb-3 block">Digital Atelier</span>
          <h1 className="font-headline text-5xl md:text-6xl text-on-background leading-tight">Curate Your <span className="italic">Heritage</span></h1>
          <p className="mt-4 text-on-surface-variant text-lg max-w-md">Our AI Muse weaves your personal wardrobe into modern Indian masterpieces.</p>
        </div>
        <button className="group relative flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full shadow-xl shadow-orange-900/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-container opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Sparkles className="relative z-10 w-5 h-5 fill-white" />
          <span className="relative z-10 font-label font-extrabold uppercase tracking-widest text-sm">Generate Outfit</span>
        </button>
      </section>

      <section className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Featured Large Card */}
        <div className="md:col-span-8 group cursor-pointer">
          <Link to={`/outfit/${OUTFITS[0].id}`}>
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={OUTFITS[0].image} alt={OUTFITS[0].name} />
                <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                  <span className="font-label text-[10px] font-bold uppercase tracking-tighter text-primary">Generated Just Now</span>
                </div>
              </div>
              <div className="p-6 flex justify-between items-center bg-surface-container-lowest">
                <div>
                  <h3 className="font-headline text-2xl text-on-background">{OUTFITS[0].name}</h3>
                  <div className="flex gap-2 mt-2">
                    {OUTFITS[0].tags.map(tag => (
                      <span key={tag} className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                </div>
                <Heart className="text-outline hover:text-tertiary transition-colors w-6 h-6" />
              </div>
            </div>
          </Link>
        </div>

        {/* Side Card 1 */}
        <div className="md:col-span-4 group cursor-pointer">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden h-full flex flex-col shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
            <div className="flex-grow overflow-hidden relative">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO0Lxbenpg4m5B3w-OJcRR_ioGC_0Ei3E2iqWcXOeY87_vW5Ro6Tbl5cxx7g8xZ2P5Nls2ZOiroSY5uERh5CrxRakMDHUEhBlr5EEJdOJ24jyxaZOx2rPC-8WZp1OOxqUTusRjS1RU_QQGxtaebbeIBv-tdtbF4Zfc3LM659IGEQTXQFlKVEDmbmPl6KTKWd-5b5Hhf4LkMwVVC5PNrmcxZaCio1Ph1iGTPMgo6g34dk4qNHxl8bklgMT4hH6vFd85tUmbJI8F5SbK" alt="Ivory Minimalist" />
            </div>
            <div className="p-6 bg-surface-container-lowest">
              <h3 className="font-headline text-xl text-on-background">Ivory Minimalist</h3>
              <p className="text-on-surface-variant text-sm mt-1 line-clamp-1">Contemporary silhouettes with heritage embroidery.</p>
            </div>
          </div>
        </div>

        {/* Small Detail Card */}
        <div className="md:col-span-4 group cursor-pointer">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
            <div className="aspect-square overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9krfBJM-shgRQPT9BcVhYBDFd8lWA-8QuD9uvfNCZGo8g8iwpp7rKlOJknx7kI_VZW3YVOoJgiD0ivw6450zgwsgw_4eP41hYRLNfHrFCEWq6Tp0VLyHQo4JaxtsMDU_NmOVTpc7rYQaGAd1o1EyNmwAX-kv3YWRvLVsPTcN7PzDn33Lvrl8FzAwDEWXmk-LCCNDJZdANjp-rAiPhHoW516LXNmQqjGndS1hSpnOONgjjXwalxnHAq6XuqLyeMsHPOb8BrsnAgZfZ" alt="Oxidized Elements" />
            </div>
            <div className="p-5 bg-surface-container-lowest">
              <span className="font-label text-[10px] font-bold uppercase tracking-widest text-primary">Accessory Match</span>
              <h3 className="font-headline text-lg text-on-background mt-1">Oxidized Elements</h3>
            </div>
          </div>
        </div>

        {/* Boutique Curations */}
        <div className="md:col-span-8 group cursor-pointer">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
            <div className="aspect-[16/7] overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaB4NpWdDQ5PYu9j6Aieaah_igOcjD64YJcNXmkTmcxjH9nH5m6R3vRBmLxO-jE-Mwn9kP45Jq3LOxVhVoK9mITUXj21OGo7wlyJKS1vLdaNEZBOl6fvonHm-tM5hzTUwBPXZd5Vc_oqNXwTvZo14du8ALVsbQFuC85EnbP9PhASeode3Iy7vjMPwxHbROMdxptKB-pQdNadUUAHFQWk7ejKNpl2fyPNQyaGyda2VduCk9cc4h2T-Lovp03_pVL9LXvTvs0-QIRnKN" alt="Boutique Curations" />
            </div>
            <div className="p-6 bg-surface-container-lowest flex items-center justify-between">
              <div>
                <h3 className="font-headline text-2xl text-on-background">Boutique Curations</h3>
                <p className="text-on-surface-variant text-sm mt-1 italic">Inspired by The Atelier's seasonal collection.</p>
              </div>
              <ArrowRight className="text-on-background hover:scale-110 transition-transform w-6 h-6" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
