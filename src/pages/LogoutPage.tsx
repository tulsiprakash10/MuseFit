import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const LogoutPage = () => {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center overflow-hidden relative">
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md flex justify-between items-center px-6 py-4">
        <div className="font-headline italic font-bold text-primary text-lg">MuseFit</div>
        <div className="flex gap-4">
          <Sparkles className="text-neutral-500 w-5 h-5" />
        </div>
      </header>
      <main className="relative w-full max-w-4xl px-8 flex flex-col items-center text-center">
        <div className="relative w-full aspect-video md:aspect-[21/9] mb-12 flex justify-center items-center">
          <div className="absolute inset-0 bg-surface-container-low rounded-xl opacity-50 scale-105"></div>
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl bg-surface-container-high/40">
            <div className="grid grid-cols-12 w-full h-full gap-4 p-6">
              <div className="col-span-7 h-full relative overflow-hidden rounded-xl transform -rotate-2">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTkg42JDZgEYo3D7Tf0LHc4GIb3cjTIZqfs1HAnKFuRkSSmx3MJWuxH2hn0OaXx5lKA3XjbRVSho27I4RrhvUCWG2Q4-zLMkCDtbZsyribFdXpjW0oWg9eSY92og3b-CTVfoCP5IfkKZA8mn3QSeL5EiF8kCHFwkV_lK0twwll8bbjcAZGhR6NRd7yvrMQgYDup28wc1gSHnHrf8toOLeBklr8y3rbAc---yRTHSwrR3Y-BLT2Ic73MULZNPPlNsDxSHf7X6CBNFZI" alt="Fabric" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
              </div>
              <div className="col-span-5 flex flex-col gap-4 text-left">
                <div className="h-1/2 bg-surface-container-lowest rounded-xl shadow-sm flex items-center justify-center overflow-hidden">
                  <img className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-bvKJfRfcY1XZCqBsAch85-T04NUu1yqGPEs_Z0jCDFrvgqR0uic3Z-Vlkbe3MJ-_pnk4U2nrYIw1Q1iNqafollFUvpzHMWUG6fy0ggDGP_KvnkCfvMwetvIx_J5Brt0g1uVln02qM4bCCWdyqQHFUCLgdXK5W_xI5gEq6pVdGC9j-IZDXtZAiLYods_D1Xpi_yi31Len7ATF0SfpJqa7nPV48QXlmQ1PmywfOKQAreVRrjgJOoQ747MasJ4AP7Ry--LWg5YiCHYe" alt="Abstract" />
                </div>
                <div className="h-1/2 bg-primary-fixed rounded-xl p-4 flex flex-col justify-end">
                  <Sparkles className="text-primary w-8 h-8 mb-2" />
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-primary-fixed-variant">Crafting New Threads</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-md">
          <h1 className="font-headline text-5xl md:text-6xl text-primary font-bold tracking-tight mb-4">
            See you soon
          </h1>
          <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-10 opacity-80">
            The atelier doors are resting, but your style story continues. Your curators are refining new heritage pieces for your next visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/" className="bg-primary text-white font-label px-12 py-4 rounded-full text-sm uppercase tracking-widest shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 text-center">
              Return to Home
            </Link>
          </div>
        </div>
      </main>
      <footer className="fixed bottom-8 text-center w-full">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
          The Atelier • Modern Heritage • MuseFit
        </p>
      </footer>
    </div>
  );
};
