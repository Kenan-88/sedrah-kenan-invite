import React from 'react';
import { ChevronDown, Sparkles, Calendar, MapPin } from 'lucide-react';

export default function HeroSection({ lang = 'en', onScrollDown }) {
  return (
    <section className="relative min-h-[92vh] md:min-h-screen flex flex-col items-center justify-between px-4 pt-16 pb-10 overflow-hidden bg-cream-radial">
      {/* Soft Background Accents (Silk draping & floral light hints) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/90 via-cream-100/70 to-cream-200/50 pointer-events-none" />
      
      {/* Decorative Golden Corner Flourishes */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t border-l border-gold-500/40 pointer-events-none" />
      <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-gold-500/40 pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b border-l border-gold-500/40 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-gold-500/40 pointer-events-none" />

      {/* Top Monogram Seal */}
      <div className="relative z-10 flex flex-col items-center animate-fade-in">
        <div className="w-14 h-14 rounded-full border border-gold-500/40 bg-white/80 backdrop-blur-sm shadow-sm flex items-center justify-center p-2 mb-3">
          <span className="font-cinzel text-base font-bold text-burgundy-900 tracking-wider">
            K<span className="text-gold-600 font-script">&</span>S
          </span>
        </div>
        <p className="font-arabic text-burgundy-800 text-lg md:text-xl font-medium tracking-wide">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </div>

      {/* Center Names in Grand Typography */}
      <div className="relative z-10 my-auto text-center max-w-xl px-4">
        <p className="font-marcellus text-xs md:text-sm uppercase tracking-[0.35em] text-burgundy-700/80 mb-3">
          {lang === 'ar' ? 'يسرنا دعوتكم لمشاركتنا فرحة عقد القران والزفاف' : 'We Invite You To Celebrate The Wedding Of'}
        </p>

        <div className="relative inline-block py-2">
          {lang === 'ar' ? (
            <div className="flex flex-col items-center">
              <h1 className="font-arabic text-6xl sm:text-7xl md:text-8xl text-burgundy-900 font-bold tracking-tight leading-tight">
                كنان <span className="text-gold-600 font-script font-normal text-5xl sm:text-6xl md:text-7xl mx-2">&amp;</span> سدرة
              </h1>
              <p className="font-cinzel text-xs tracking-[0.4em] uppercase text-gold-700/80 mt-2">
                Kenan &amp; Sidra
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-burgundy-900 tracking-tight leading-none">
                Kenan
                <span className="block my-1 font-script text-4xl sm:text-5xl md:text-6xl text-gold-600 font-normal">
                  &amp;
                </span>
                Sidra
              </h1>
            </div>
          )}
        </div>

        {/* Ornate Gold Divider */}
        <div className="ornate-divider w-48 mx-auto my-6">
          <span className="w-2 h-2 rotate-45 bg-gold-500/70" />
        </div>

        {/* Date & Location Pill Badge */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-6 px-6 py-3 rounded-2xl bg-white/70 backdrop-blur-md border border-gold-500/30 shadow-luxury">
          <div className="flex items-center gap-2 text-burgundy-900">
            <Calendar className="w-4 h-4 text-gold-600" />
            <span className="font-marcellus text-sm font-medium tracking-wider">
              {lang === 'ar' ? 'السبت، ١٩ سبتمبر ٢٠٢٦' : 'Saturday, September 19, 2026'}
            </span>
          </div>
          <span className="hidden sm:inline text-gold-400">•</span>
          <div className="flex items-center gap-2 text-burgundy-800">
            <MapPin className="w-4 h-4 text-gold-600" />
            <span className="font-marcellus text-sm tracking-wider">
              {lang === 'ar' ? 'القصر الملكي' : 'The Grand Pavilion'}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bouncing Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center mt-6">
        <button
          onClick={onScrollDown}
          aria-label="Scroll to formal invitation"
          className="group flex flex-col items-center gap-1.5 text-burgundy-800/70 hover:text-burgundy-900 transition-colors focus:outline-none"
        >
          <span className="font-marcellus text-[11px] uppercase tracking-[0.25em]">
            {lang === 'ar' ? 'انزل للأسفل' : 'Scroll Down'}
          </span>
          <div className="w-7 h-7 rounded-full border border-gold-500/40 bg-white/60 flex items-center justify-center animate-bounce-subtle group-hover:border-gold-600">
            <ChevronDown className="w-4 h-4 text-gold-700" />
          </div>
        </button>
      </div>
    </section>
  );
}
