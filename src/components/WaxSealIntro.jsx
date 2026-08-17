import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';

export default function WaxSealIntro({ onOpen, lang = 'en' }) {
  const [isOpening, setIsOpening] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Golden sparkle confetti
    try {
      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.52 },
        colors: ['#D4AF37', '#ECC86E', '#FDF7E7', '#8c1a2d'],
        disableForReducedMotion: true,
      });
    } catch (e) {
      // Confetti fallback
    }

    setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        onOpen();
      }, 700);
    }, 900);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-burgundy-950 transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundImage: `radial-gradient(circle at center, #520e1a 0%, #380a11 50%, #1a0307 100%)`,
      }}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none animate-pulse-subtle" />

      {/* Decorative Golden Corner Borders */}
      <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-gold-500/40 pointer-events-none" />
      <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-gold-500/40 pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-gold-500/40 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-gold-500/40 pointer-events-none" />

      {/* Envelope Outer Mockup */}
      <div className="relative w-[90%] max-w-md mx-auto p-8 text-center">
        {/* Monogram Top Banner */}
        <div className="mb-6 flex flex-col items-center">
          <span className="font-arabic text-gold-300 text-xl sm:text-2xl mb-4 tracking-wide font-medium">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>

          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gold-500/15 border border-gold-400/50 shadow-sm backdrop-blur-sm">
            <Sparkles className="w-3 h-3 text-gold-300" />
            <span className="font-arabic text-sm sm:text-base font-semibold text-gold-200 tracking-wide">
              {lang === 'ar' ? 'دعوة زفاف خاصة' : 'Royal Wedding Invitation'}
            </span>
            <Sparkles className="w-3 h-3 text-gold-300" />
          </div>
        </div>

        {/* Envelope Body Card */}
        <div className="relative mx-auto w-full aspect-[4/3] max-w-sm rounded-2xl bg-gradient-to-b from-burgundy-900 to-burgundy-950 border border-gold-500/30 p-6 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
          {/* Envelope Flap Triangles */}
          <div
            className={`absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-burgundy-800 to-burgundy-900 border-b border-gold-500/30 origin-top transition-transform duration-700 ease-in-out ${
              isOpening ? '-scale-y-100 -translate-y-4' : ''
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          />

          {/* Golden Internal Edge */}
          <div className="absolute inset-2 border border-gold-500/20 rounded-xl pointer-events-none" />

          {/* Couple Names Foil on Envelope */}
          <div className="relative z-10 my-auto flex flex-col items-center">
            {lang === 'ar' ? (
              <>
                <h1 className="font-arabic text-3xl md:text-4xl text-cream-100 font-bold tracking-wide">
                  كنان <span className="text-gold-400 font-script text-3xl md:text-4xl">&</span> سدرة
                </h1>
                <p className="mt-1 font-arabic text-sm text-gold-300/85">
                  ١٩ سبتمبر ٢٠٢٦
                </p>
              </>
            ) : (
              <>
                <h1 className="font-serif text-3xl md:text-4xl text-cream-100 tracking-wide">
                  Kenan <span className="text-gold-400 font-script text-3xl md:text-4xl">&</span> Sidra
                </h1>
                <p className="mt-2 font-marcellus text-xs uppercase tracking-[0.25em] text-gold-300/75">
                  September 19, 2026
                </p>
              </>
            )}
          </div>

          {/* Realistic 3D Interactive Wax Seal */}
          <div className="relative z-20 mt-4 flex items-center justify-center">
            <button
              onClick={handleOpen}
              disabled={isOpening}
              aria-label="Open Wedding Invitation"
              className={`group relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full wax-seal cursor-pointer transition-all duration-500 hover:scale-105 active:scale-95 focus:outline-none ${
                isOpening ? 'scale-125 rotate-45 opacity-80' : ''
              }`}
            >
              {/* Outer Golden Glow Pulse */}
              <div className="absolute -inset-2 rounded-full border border-gold-400/40 animate-ping opacity-30 pointer-events-none" />

              {/* Inner Stamp Engraving */}
              <div className="wax-seal-inner w-16 h-16 md:w-20 md:h-20 rounded-full border border-gold-600/50 flex flex-col items-center justify-center bg-burgundy-900/60 shadow-inner">
                <span className="font-cinzel text-xl md:text-2xl font-bold tracking-tighter gold-text-foil drop-shadow-md">
                  K & S
                </span>
                <Heart className="w-3 h-3 text-gold-400/80 mt-0.5 fill-gold-400/40" />
              </div>

              {/* Wax Organic Drops (CSS decorative blobs) */}
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-burgundy-800 shadow-md" />
              <span className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-burgundy-900 shadow-md" />
            </button>
          </div>
        </div>

        {/* Action Prompt */}
        <div className="mt-6 flex flex-col items-center">
          <button
            onClick={handleOpen}
            className="flex items-center gap-2 px-7 py-3 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-200 text-xs font-marcellus uppercase tracking-[0.2em] transition hover:bg-gold-500/25 hover:border-gold-400 hover:text-white cursor-pointer shadow-lg hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>{lang === 'ar' ? 'اضغط على الختم لفتح الدعوة' : 'Tap Seal to Open Invitation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
