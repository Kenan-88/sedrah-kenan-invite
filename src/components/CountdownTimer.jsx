import React, { useState, useEffect } from 'react';
import { Clock, Heart, Sparkles } from 'lucide-react';

export default function CountdownTimer({ lang = 'en' }) {
  // Target Event Date: September 19, 2026 at 19:00 (7:00 PM)
  const targetDate = new Date('2026-09-19T19:00:00');

  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: false,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isFinished: false,
      };
    } else {
      timeLeft.isFinished = true;
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    {
      value: timeLeft.days,
      labelEn: 'Days',
      labelAr: 'أيام',
    },
    {
      value: timeLeft.hours,
      labelEn: 'Hours',
      labelAr: 'ساعات',
    },
    {
      value: timeLeft.minutes,
      labelEn: 'Minutes',
      labelAr: 'دقائق',
    },
    {
      value: timeLeft.seconds,
      labelEn: 'Seconds',
      labelAr: 'ثواني',
    },
  ];

  return (
    <section className="relative py-16 px-4 bg-burgundy-950 text-cream-50 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-burgundy-800/40 via-burgundy-950 to-burgundy-950 pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto text-center">
        {/* Section Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-marcellus uppercase tracking-[0.25em] mb-4">
          <Clock className="w-3.5 h-3.5 text-gold-400" />
          <span>{lang === 'ar' ? 'العد التنازلي للموعد المنتظر' : 'Counting Down The Moments'}</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-cream-100 font-bold mb-2">
          {lang === 'ar' ? 'حتى اللحظة الكبرى' : 'Until The Big Day'}
        </h2>
        <p className="font-marcellus text-xs sm:text-sm text-gold-200/80 mb-8 max-w-sm mx-auto">
          {lang === 'ar'
            ? 'نعد الثواني واللحظات لنحتفل معاً بأجمل ليالي العمر'
            : 'Counting every precious second until we unite in love and celebration.'}
        </p>

        {/* 4 Minimalist Luxury Countdown Cards */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
          {timeUnits.map((unit, idx) => (
            <div
              key={idx}
              className="paper-card-dark rounded-2xl p-3 sm:p-5 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 hover:border-gold-400/60 group"
            >
              {/* Top gold line accent */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

              {/* Number Digit */}
              <span className="font-cinzel text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white group-hover:text-gold-300 transition-colors">
                {String(unit.value).padStart(2, '0')}
              </span>

              {/* Unit Label */}
              <span className="font-marcellus text-[10px] sm:text-xs uppercase tracking-[0.18em] text-gold-400/90 mt-1 sm:mt-2">
                {lang === 'ar' ? unit.labelAr : unit.labelEn}
              </span>
            </div>
          ))}
        </div>

        {/* Date Footnote */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-marcellus text-gold-300/70">
          <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/30" />
          <span>{lang === 'ar' ? '١٩ سبتمبر ٢٠٢٦ • الساعة ٧:٠٠ مساءً' : 'September 19, 2026 • 7:00 PM'}</span>
        </div>
      </div>
    </section>
  );
}
