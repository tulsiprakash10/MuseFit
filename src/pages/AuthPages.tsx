import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Apple, Sparkles, Sprout } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="bg-pattern min-h-screen flex items-center justify-center p-6 bg-surface">
      <main className="relative w-full max-w-[440px] z-10">
        <div className="mb-12 text-center">
          <h1 className="font-headline italic font-bold text-4xl text-primary tracking-tight">MuseFit</h1>
          <p className="font-label uppercase tracking-widest text-[10px] mt-2 text-primary/60">Digital Atelier & Wellness</p>
        </div>
        <div className="bg-surface/70 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 shadow-xl shadow-primary/5 ring-1 ring-white/20">
          <header className="mb-10 text-center">
            <h2 className="font-headline text-3xl text-on-surface mb-2">Welcome back</h2>
            <div className="h-0.5 w-12 bg-primary/20 mx-auto rounded-full"></div>
          </header>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-wider font-bold text-on-surface-variant ml-1">Email Address</label>
              <input className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline/40" placeholder="your@atelier.com" required type="email" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="font-label text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">Password</label>
                <Link to="#" className="text-[10px] uppercase tracking-wider font-bold text-primary hover:text-tertiary transition-colors">Forgot?</Link>
              </div>
              <input className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline/40" placeholder="••••••••" required type="password" />
            </div>
            <button className="w-full mt-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold py-4 rounded-full shadow-lg shadow-primary/20 hover:scale-[0.98] transition-transform duration-150 flex items-center justify-center gap-2 group" type="submit">
              <span className="font-label uppercase tracking-widest text-sm">Sign In</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          <div className="flex items-center my-8 gap-4">
            <div className="flex-1 h-[1px] bg-outline-variant/30"></div>
            <span className="font-label text-[10px] uppercase tracking-widest text-outline">or continue with</span>
            <div className="flex-1 h-[1px] bg-outline-variant/30"></div>
          </div>
          <div className="flex gap-4">
            <button className="flex-1 flex justify-center items-center py-3 rounded-xl bg-surface-container-lowest ring-1 ring-outline-variant/20 hover:bg-surface-bright transition-colors">
              <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9cPPdWHxn4-XuACfI73ul9W7WGluZ-0BaSC7UsN8bXRBo4bGJeQU17IU7GFwTmg-yRl1kgljxK7VYujD06X4LVtjqkc5Fi1XoJaAioVDXD1kYJxW7g1i2Tex3cPTeCWlfB4-Qg_w_cUxk8TFYVg6agzPbuzuGaBslBfwfYfWTuCqosek5IUQObE0Yjr9sM55t0KqXgdwPkRIhpvhWUIvlnOWRUdFsUCGEhq3A7fu5aMo3C-n5PSs_lZrq7_1xaLakoS2RNzMqSSbA" />
            </button>
            <button className="flex-1 flex justify-center items-center py-3 rounded-xl bg-surface-container-lowest ring-1 ring-outline-variant/20 hover:bg-surface-bright transition-colors">
              <Apple className="w-5 h-5 text-on-surface" />
            </button>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-on-surface-variant font-medium">
            Don’t have an account? 
            <Link className="text-primary font-bold hover:underline decoration-primary-container decoration-2 underline-offset-4 ml-1 transition-all" to="/signup">Sign up</Link>
          </p>
        </div>
      </main>
      <div className="fixed top-0 right-0 p-12 opacity-10 pointer-events-none">
        <Sparkles className="w-[120px] h-[120px] text-primary" />
      </div>
      <div className="fixed bottom-0 left-0 p-12 opacity-10 pointer-events-none">
        <Sprout className="w-[120px] h-[120px] text-primary" />
      </div>
    </div>
  );
};

export const SignupPage = () => {
  const navigate = useNavigate();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="bg-background min-h-screen relative overflow-x-hidden flex flex-col md:flex-row items-stretch">
      <section className="hidden lg:flex lg:w-1/2 relative bg-surface-container overflow-hidden items-center justify-center p-12">
        <div className="relative z-10 w-full max-w-lg aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shadow-primary/10">
          <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBujqEHaQkLxr9UvEvZ_GzKLdNggos24ikjGsQw6V8fxNV-DhIkYZwmuLxBgbEle6SZpIP8lzznwRlD50xQl_U5azs4EXkVmAGndyNTexQnZvQw09Pmb5Hvcku7KwYR5tUCTQgPFppZHPTq8Qdn0K390G_ERpOfouGyNu1vwSRiK2FArwLKKS0trAguQSdsmeNNSR8mMzU3J_LtltfS2vlJLGdFuxzBolUAj1DzkQfSybdhUoFDQF0MB0RZp4DSQVn47augtOL96r6Y" alt="Heritage" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <p className="font-headline italic text-4xl text-white mb-2 leading-tight">Crafted for your unique silhouette.</p>
            <p className="font-body text-surface-bright/90 text-sm tracking-widest uppercase">The Digital Atelier Experience</p>
          </div>
        </div>
      </section>
      <section className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12 md:px-16 lg:px-24">
        <div className="mb-12 text-center lg:text-left w-full max-w-md">
          <h1 className="font-headline italic font-bold text-3xl text-primary mb-2">MuseFit</h1>
          <div className="h-px w-12 bg-primary/30 mb-8 mx-auto lg:mx-0"></div>
        </div>
        <div className="w-full max-w-md">
          <header className="mb-10 text-center lg:text-left">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4 leading-tight tracking-tight">Start styling smarter</h2>
            <p className="text-on-surface-variant font-body text-lg">Join our exclusive community of modern connoisseurs.</p>
          </header>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-[0.15em] text-outline font-bold ml-1">Full Name</label>
              <input className="w-full bg-surface-container-high border-none rounded-lg px-5 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant text-on-surface" placeholder="Enter your name" required />
            </div>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-[0.15em] text-outline font-bold ml-1">Email Address</label>
              <input className="w-full bg-surface-container-high border-none rounded-lg px-5 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant text-on-surface" placeholder="you@example.com" required type="email" />
            </div>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-[0.15em] text-outline font-bold ml-1">Password</label>
              <input className="w-full bg-surface-container-high border-none rounded-lg px-5 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant text-on-surface" placeholder="••••••••" required type="password" />
            </div>
            <div className="pt-4">
              <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white font-bold py-5 rounded-full shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group" type="submit">
                <span>Create Account</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="pt-8 text-center">
              <p className="text-on-surface-variant text-sm font-body">
                Already part of the atelier? 
                <Link className="text-primary font-bold hover:underline ml-1" to="/login">Sign in here</Link>
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
