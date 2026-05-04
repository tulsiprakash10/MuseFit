import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, Sparkles, Search, Home, Shirt, Wand2, User, Menu, LayoutDashboard, Upload, Settings, LogOut } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { MOCK_USER } from '@/src/constants';

export const Header = () => {
  const location = useLocation();
  const isAuthPage = ['/login', '/signup', '/logout'].includes(location.pathname);
  const isLanding = location.pathname === '/';

  if (isAuthPage) return null;

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 backdrop-blur-xl border-b shadow-sm',
        isLanding
          ? 'bg-background/95 border-outline-variant/40 shadow-primary/5'
          : 'bg-white/80 border-outline-variant/20'
      )}
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 py-5 md:px-10 lg:px-14">
        <div className="flex items-center gap-7 lg:gap-10">
          <Link to="/" className="font-headline text-primary text-3xl font-extrabold tracking-tight leading-none">
            Muse<span className="italic text-primary-container">Fit</span>
          </Link>
          {isLanding ? (
            <nav className="hidden md:flex items-center gap-4">
              <LandingNavLink to="/">Home</LandingNavLink>
              <LandingNavLink to="/wardrobe">Wardrobe</LandingNavLink>
              <LandingNavLink to="/ai-muse">AI Muse</LandingNavLink>
              <LandingNavLink to="/signup">Pricing</LandingNavLink>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-8 lg:gap-10">
              <NavLink to="/dashboard" active={location.pathname === '/dashboard'}>Dashboard</NavLink>
              <NavLink to="/wardrobe" active={location.pathname === '/wardrobe'}>Wardrobe</NavLink>
              <NavLink to="/upload" active={location.pathname === '/upload'}>Upload</NavLink>
              <NavLink to="/ai-muse" active={location.pathname === '/ai-muse'}>AI Muse</NavLink>
              <NavLink to="/settings" active={location.pathname === '/settings'}>Settings</NavLink>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-3 md:gap-4">
          {!isLanding && (
            <div className="hidden sm:flex bg-surface-container-high rounded-full px-5 py-2.5 items-center gap-3 border border-outline-variant/30">
              <Search className="text-outline w-4 h-4" />
              <input
                className="bg-transparent border-none focus:ring-0 text-sm font-label tracking-wide w-40"
                placeholder="Search Atelier..."
                type="text"
              />
            </div>
          )}
          <button
            className={cn(
              'text-primary hover:scale-95 transition-transform rounded-full border border-primary/20',
              isLanding ? 'p-2 bg-primary/10' : 'p-2.5 bg-primary/5'
            )}
          >
            {isLanding ? <Search className="w-4 h-4" /> : <Bell className="w-5 h-5" />}
          </button>
          <button
            className={cn(
              'text-primary hover:scale-95 transition-transform rounded-full border border-primary/20',
              isLanding ? 'p-2 bg-primary/10' : 'p-2.5 bg-primary/5'
            )}
          >
            <Sparkles className={isLanding ? 'w-4 h-4' : 'w-5 h-5'} />
          </button>
          <Link to="/settings">
            <img
              alt="User profile"
              className={cn(
                'rounded-full object-cover border-2 border-primary/30 shadow-sm',
                isLanding ? 'w-8 h-8' : 'w-9 h-9'
              )}
              src={MOCK_USER.avatar}
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({ to, children, active }: { to: string, children: React.ReactNode, active?: boolean }) => (
  <Link
    to={to}
    className={cn(
      'font-headline text-[1.05rem] tracking-tight transition-all duration-300 pb-1',
      active
        ? 'text-primary font-extrabold border-b-2 border-primary'
        : 'text-on-surface/75 font-semibold hover:text-primary'
    )}
  >
    {children}
  </Link>
);

const LandingNavLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
  <Link
    to={to}
    className="text-xs font-label font-bold uppercase tracking-wider text-primary bg-primary/15 hover:bg-primary/25 transition-colors px-3 py-1.5 rounded-md border border-primary/20"
  >
    {children}
  </Link>
);

export const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Shirt, label: 'Wardrobe', path: '/wardrobe' },
    { icon: Upload, label: 'Upload', path: '/upload' },
    { icon: Wand2, label: 'Stylist', path: '/ai-muse' },
    { icon: User, label: 'Profile', path: '/settings' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-[calc(100vh-5rem)] w-64 fixed left-0 top-20 bg-surface-dim py-8 shadow-xl shadow-orange-900/5 transition-all">
      <div className="px-6 mb-8">
        <h2 className="font-headline text-2xl text-primary">The Atelier</h2>
        <p className="font-label uppercase tracking-widest text-[10px] opacity-60">Modern Heritage</p>
      </div>
      <div className="flex-1 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "flex items-center gap-4 px-6 py-3 transition-all font-label uppercase tracking-widest text-xs",
              location.pathname === item.path 
                ? "bg-primary text-white rounded-r-full font-bold ml-0 mr-4 translate-x-1" 
                : "text-on-background opacity-70 hover:opacity-100 hover:bg-primary/10"
            )}
          >
            <item.icon className="w-4 h-4" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
      <div className="px-6 mt-auto">
        <button className="w-full py-3 bg-gradient-to-r from-primary to-primary-container text-white rounded-full font-label uppercase tracking-widest text-xs font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
          Book Stylist
        </button>
        <Link to="/logout" className="mt-4 flex items-center gap-4 text-on-background opacity-50 hover:opacity-100 transition-opacity font-label uppercase tracking-widest text-[10px]">
          <LogOut className="w-3 h-3" />
          Logout
        </Link>
      </div>
    </aside>
  );
};

export const MobileNav = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Shirt, label: 'Wardrobe', path: '/wardrobe' },
    { icon: Upload, label: 'Upload', path: '/upload' },
    { icon: User, label: 'Profile', path: '/settings' },
    { icon: Menu, label: 'More', path: '/ai-muse' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-end pb-4 px-2 bg-white/80 backdrop-blur-xl z-50 rounded-t-[1.5rem] shadow-[0_-4px_20px_0_rgba(144,77,0,0.06)]">
      {navItems.map((item, idx) => {
        const isActive = location.pathname === item.path;
        // Special styling for the middle item
        if (idx === 2) {
          return (
            <Link 
              key={item.label}
              to={item.path}
              className="flex flex-col items-center justify-center bg-primary text-white rounded-full w-12 h-12 mb-2 shadow-lg shadow-orange-900/20 scale-110 active:scale-90 transition-transform"
            >
              <item.icon className="w-5 h-5" />
            </Link>
          );
        }
        return (
          <Link 
            key={item.label}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center transition-transform active:scale-90 pb-2",
              isActive ? "text-primary" : "text-neutral-400"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-label text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
