import React from 'react';
import { User, Bell, Shield, Edit2, EyeOff, BarChart, CreditCard } from 'lucide-react';
import { MOCK_USER } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const SettingsPage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="font-headline text-5xl font-bold text-primary mb-2 tracking-tight">Settings</h1>
        <p className="text-on-surface-variant font-body text-lg">Curate your digital atelier experience.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <User className="text-primary w-5 h-5" />
              <h2 className="font-label uppercase tracking-[0.2em] text-sm font-bold text-outline">Account Details</h2>
            </div>
            <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-outline-variant/10">
                <div className="relative group">
                  <img className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md" src={MOCK_USER.avatar} alt={MOCK_USER.name} />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Edit2 className="text-white w-4 h-4" />
                  </div>
                </div>
                <div>
                  <p className="font-headline text-xl font-bold">{MOCK_USER.name}</p>
                  <p className="text-on-surface-variant text-sm">Member since {MOCK_USER.memberSince}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[10px] font-bold uppercase tracking-wider">{MOCK_USER.role}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="font-label uppercase tracking-widest text-[10px] text-outline ml-1">Display Name</label>
                  <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 text-sm focus:ring-1 focus:ring-primary/20" type="text" defaultValue={MOCK_USER.name} />
                </div>
                <div className="space-y-1.5">
                  <label className="font-label uppercase tracking-widest text-[10px] text-outline ml-1">Email Address</label>
                  <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 text-sm focus:ring-1 focus:ring-primary/20" type="email" defaultValue={MOCK_USER.email} />
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <Bell className="text-primary w-5 h-5" />
              <h2 className="font-label uppercase tracking-[0.2em] text-sm font-bold text-outline">Notification Preferences</h2>
            </div>
            <div className="bg-surface-container-low rounded-xl divide-y divide-outline-variant/10">
              {[
                { title: 'Style Recommendations', desc: 'Daily AI-curated looks based on your wardrobe.', active: true },
                { title: 'Artisan Drops', desc: 'Alerts for limited edition textile and silhouette releases.', active: true },
                { title: 'Fittings & Events', desc: 'Reminders for virtual stylist appointments.', active: false }
              ].map((pref, idx) => (
                <div key={idx} className="flex items-center justify-between p-6">
                  <div>
                    <p className="font-medium text-on-surface">{pref.title}</p>
                    <p className="text-xs text-on-surface-variant">{pref.desc}</p>
                  </div>
                  <div className={cn("w-12 h-6 rounded-full relative cursor-pointer shadow-inner transition-colors", pref.active ? "bg-primary" : "bg-surface-variant")}>
                    <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all", pref.active ? "right-1" : "left-1")}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <Shield className="text-primary w-5 h-5" />
              <h2 className="font-label uppercase tracking-[0.2em] text-sm font-bold text-outline">Privacy & Ethics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-6 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer">
                <EyeOff className="text-primary mb-3 w-6 h-6" />
                <p className="font-headline text-lg font-bold mb-1">Private Wardrobe</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">Hide your collection from the community explore feed.</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl border border-transparent hover:border-primary/20 transition-all cursor-pointer">
                <BarChart className="text-primary mb-3 w-6 h-6" />
                <p className="font-headline text-lg font-bold mb-1">AI Training</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">Allow our Muse AI to learn from your style preferences anonymously.</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-primary/5 rounded-xl p-8 border border-primary/10">
            <h3 className="font-headline text-xl font-bold text-primary mb-4">Membership</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-primary/5">
                <span className="text-sm font-medium">Plan</span>
                <span className="text-sm font-bold text-primary">Atelier Pro</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-primary/5">
                <span className="text-sm font-medium">Renewal</span>
                <span className="text-sm text-on-surface-variant">Dec 12, 2024</span>
              </div>
            </div>
            <button className="w-full mt-6 py-2 border border-primary text-primary rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
              Manage Billing
            </button>
          </div>
          
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
            <h3 className="font-headline text-lg font-bold mb-4">Style Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-primary rounded-full"></div>
                <div>
                  <p className="text-[10px] font-label uppercase tracking-wider text-outline">Sustainability Score</p>
                  <p className="font-bold text-lg">94%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-tertiary rounded-full"></div>
                <div>
                  <p className="text-[10px] font-label uppercase tracking-wider text-outline">Heritage Preservation</p>
                  <p className="font-bold text-lg">82%</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-16 flex justify-end gap-4 border-t border-outline-variant/20 pt-8 mb-24">
        <button className="px-8 py-3 text-neutral-500 font-bold uppercase tracking-widest text-xs hover:text-on-surface transition-colors">Discard</button>
        <button className="px-8 py-3 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">Save Changes</button>
      </div>
    </div>
  );
};
