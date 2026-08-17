import React from 'react';
import { Heart, Sparkles, Play, Pause, BookOpen } from 'lucide-react';

export default function FormalInvitation({
  lang = 'en',
  isPlayingQuran,
  onToggleQuran,
  reciter,
  onChangeReciter,
}) {
  return (
    <section id="invitation" className="relative py-20 px-4 bg-cream-100">
      <div className="max-w-2xl mx-auto">
        {/* Luxury Parchment Card Container */}
        <div className="paper-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden transition-all duration-500">
          {/* Inner Golden Foil Frame */}
          <div className="absolute inset-3 sm:inset-4 border border-gold-500/30 rounded-2xl pointer-events-none" />
          <div className="absolute inset-4 sm:inset-5 border border-gold-500/15 rounded-xl pointer-events-none" />

          {/* Top Calligraphy Verse / Quranic Audio Trigger */}
          <div className="relative z-10 mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                <BookOpen className="w-5 h-5 text-gold-600" />
              </div>

              {/* Calm, Non-Flickering Audio Listen / Pause Button */}
              <button
                onClick={onToggleQuran}
                aria-label="Play Quran Recitation"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-arabic transition-all duration-300 shadow-sm cursor-pointer ${
                  isPlayingQuran
                    ? 'bg-burgundy-900 text-gold-300 border border-gold-500/60 shadow-md font-semibold'
                    : 'bg-white border border-gold-500/40 text-burgundy-900 hover:bg-gold-500/15'
                }`}
                title="استماع إلى تلاوة الآية الكريمة"
              >
                {isPlayingQuran ? (
                  <>
                    <div className="flex items-end gap-0.5 h-3">
                      <span className="w-0.5 h-3 bg-gold-400" />
                      <span className="w-0.5 h-2 bg-gold-400" />
                      <span className="w-0.5 h-3 bg-gold-400" />
                    </div>
                    <span>{lang === 'ar' ? 'إيقاف التلاوة' : 'Pause Recitation'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-gold-600 text-gold-600" />
                    <span>{lang === 'ar' ? 'استمع للآية الكريمة 🎧' : 'Listen to Ayah 🎧'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Reciter Selector */}
            {onChangeReciter && (
              <div className="flex items-center justify-center gap-2 mb-3 text-[11px] font-arabic text-gold-800">
                <span className="text-burgundy-700/70">{lang === 'ar' ? 'القارئ:' : 'Reciter:'}</span>
                <button
                  onClick={() => onChangeReciter('abdulbasit')}
                  className={`px-2.5 py-0.5 rounded-full transition ${
                    reciter === 'abdulbasit' ? 'bg-burgundy-900 text-gold-300 font-bold' : 'hover:bg-gold-500/10'
                  }`}
                >
                  {lang === 'ar' ? 'عبد الباسط عبد الصمد' : 'Abdul Basit'}
                </button>
                <span>•</span>
                <button
                  onClick={() => onChangeReciter('alafasy')}
                  className={`px-2.5 py-0.5 rounded-full transition ${
                    reciter === 'alafasy' ? 'bg-burgundy-900 text-gold-300 font-bold' : 'hover:bg-gold-500/10'
                  }`}
                >
                  {lang === 'ar' ? 'مشاري العفاسي' : 'Mishary Alafasy'}
                </button>
              </div>
            )}

            {/* Sacred Verse in Large Amiri Calligraphy */}
            <p className="font-arabic text-xl sm:text-2xl text-burgundy-900 leading-relaxed max-w-lg mx-auto font-semibold pt-1">
              « وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ »
            </p>
            <p className="mt-2 font-marcellus text-xs text-burgundy-700/70 tracking-widest uppercase">
              {lang === 'ar' ? 'سورة الروم • الآية ٢١' : 'Surah Ar-Rum • 30:21'}
            </p>
          </div>

          {/* Ornate Divider */}
          <div className="ornate-divider w-36 mx-auto my-6">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          </div>

          {/* Family Placeholders */}
          <div className="relative z-10 space-y-4 my-6">
            <p className="font-marcellus text-xs sm:text-sm uppercase tracking-[0.28em] text-burgundy-800/80">
              {lang === 'ar' ? 'ببركة من الله وتوفيقه، يتشرف' : 'Together with their beloved families'}
            </p>

            <div className="py-2">
              <p className="font-serif text-lg sm:text-xl text-burgundy-950 font-medium tracking-wide">
                {lang === 'ar' ? 'عائلة السيد / والد العريس الكريمة' : 'Mr. & Mrs. Father of Groom'}
              </p>
              <p className="font-script text-2xl text-gold-600 my-1">&amp;</p>
              <p className="font-serif text-lg sm:text-xl text-burgundy-950 font-medium tracking-wide">
                {lang === 'ar' ? 'عائلة السيد / والد العروس الكريمة' : 'Mr. & Mrs. Father of Bride'}
              </p>
            </div>

            <p className="font-marcellus text-xs sm:text-sm uppercase tracking-[0.25em] text-burgundy-800/80 pt-2">
              {lang === 'ar'
                ? 'بدعوة سيادتكم لمشاركتنا فرحتنا بمناسبة عقد قران وزفاف ولديهما'
                : 'Request the honour of your presence to celebrate the wedding union of'}
            </p>
          </div>

          {/* Bride & Groom Name Display */}
          <div className="relative z-10 py-5">
            {lang === 'ar' ? (
              <div>
                <h2 className="font-arabic text-4xl sm:text-5xl md:text-6xl text-burgundy-900 font-bold tracking-tight">
                  كنان <span className="text-gold-600 font-script font-normal text-4xl sm:text-5xl">&amp;</span> سدرة
                </h2>
                <p className="font-cinzel text-sm sm:text-base text-gold-700 tracking-[0.3em] uppercase mt-2">
                  Kenan &amp; Sidra
                </p>
              </div>
            ) : (
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-burgundy-900 font-bold tracking-tight">
                  Kenan <span className="text-gold-600 font-script font-normal text-3xl sm:text-4xl">&amp;</span> Sidra
                </h2>
                <p className="font-arabic text-xl sm:text-2xl text-gold-700 font-medium mt-1">
                  كنان <span className="text-burgundy-900 font-script">&amp;</span> سدرة
                </p>
              </div>
            )}
          </div>

          {/* Welcoming Note */}
          <div className="relative z-10 mt-6 pt-4 border-t border-gold-500/20 max-w-md mx-auto">
            <p className="font-marcellus text-xs sm:text-sm text-burgundy-800/80 leading-relaxed">
              {lang === 'ar'
                ? 'حضوركم يكتمل به سرورنا، ودعاؤكم الصادق يبهج قلوبنا. بارك الله فيكم وجمعنا على الخير دائماً.'
                : 'Your gracious presence and heartfelt prayers will make this joyous occasion truly memorable. We look forward to celebrating this blessed evening together.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
