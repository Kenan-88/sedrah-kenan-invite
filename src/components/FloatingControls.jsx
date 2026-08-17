import React from 'react';
import { Sparkles, Globe, Heart, Users, BookOpen, Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function FloatingControls({
  isPlayingQuran,
  onToggleQuran,
  petalsEnabled,
  onTogglePetals,
  lang,
  onToggleLang,
  onScrollToRSVP,
  onOpenAdminDashboard,
}) {
  return (
    <aside aria-label="Quick Controls" className="fixed bottom-4 inset-x-0 z-40 flex flex-col items-center justify-center px-3 pointer-events-none gap-2">
      {/* Main Floating Action Controls Bar */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 p-2 rounded-full bg-burgundy-950/90 backdrop-blur-lg border border-gold-500/40 shadow-2xl text-cream-100 transition-all duration-300 hover:border-gold-400 max-w-full overflow-x-auto">
        {/* Quran Recitation Play/Pause Button */}
        <button
          onClick={onToggleQuran}
          aria-label={isPlayingQuran ? 'Pause Quran Recitation' : 'Play Quran Recitation'}
          className={`flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-full text-xs font-arabic transition-all cursor-pointer ${
            isPlayingQuran
              ? 'bg-gold-500/30 text-gold-300 border border-gold-500/50 shadow-sm'
              : 'hover:bg-white/10 text-cream-200'
          }`}
          title="تشغيل / إيقاف تلاوة الآية الكريمة"
        >
          {isPlayingQuran ? (
            <>
              <div className="flex items-end gap-0.5 h-3.5 mr-0.5">
                <span className="w-0.5 h-3 bg-gold-400 animate-pulse" />
                <span className="w-0.5 h-2 bg-gold-400 animate-bounce" />
                <span className="w-0.5 h-3.5 bg-gold-400 animate-pulse" />
              </div>
              <span className="text-xs font-semibold text-gold-200">
                {lang === 'ar' ? 'سورة الروم: ٢١' : 'Surah Ar-Rum: 21'}
              </span>
            </>
          ) : (
            <>
              <BookOpen className="w-4 h-4 text-gold-400" />
              <span className="text-xs">
                {lang === 'ar' ? 'تلاوة الآية الكريمة' : 'Play Ayah'}
              </span>
            </>
          )}
        </button>

        <span className="w-px h-4 bg-gold-500/30" />

        {/* Language Switcher (EN / AR) */}
        <button
          onClick={onToggleLang}
          aria-label="Switch Language"
          className="flex items-center gap-1.5 px-2.5 py-1.5 sm:py-2 rounded-full text-xs font-serif hover:bg-white/10 text-gold-300 transition cursor-pointer"
          title="تبديل اللغة / Switch Language"
        >
          <Globe className="w-3.5 h-3.5 text-gold-400" />
          <span className="font-bold">{lang === 'en' ? 'عربي' : 'EN'}</span>
        </button>

        <span className="w-px h-4 bg-gold-500/30" />

        {/* Petals Effect Toggle */}
        <button
          onClick={onTogglePetals}
          aria-label="Toggle Falling Petals"
          className={`p-2 rounded-full transition cursor-pointer ${
            petalsEnabled ? 'text-gold-400 bg-gold-500/20' : 'text-cream-300 hover:bg-white/10'
          }`}
          title="تأثير بتلات الذهب"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        <span className="w-px h-4 bg-gold-500/30" />

        {/* Jump to RSVP Button */}
        <button
          onClick={onScrollToRSVP}
          aria-label="Jump to RSVP"
          className="btn-gold px-4 py-2 rounded-full text-xs font-marcellus uppercase tracking-widest font-bold flex items-center gap-1.5 shadow-md whitespace-nowrap cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 fill-burgundy-950" />
          <span>{lang === 'ar' ? 'تأكيد الحضور' : 'RSVP'}</span>
        </button>

        {/* Organizer Dashboard Quick Access */}
        {onOpenAdminDashboard && (
          <>
            <span className="w-px h-4 bg-gold-500/30" />
            <button
              onClick={onOpenAdminDashboard}
              aria-label="Organizer Portal"
              className="p-2 rounded-full bg-white/10 hover:bg-gold-500/25 text-gold-300 border border-gold-500/30 transition cursor-pointer"
              title="لوحة تحكم العروسين • كشف المدعوين"
            >
              <Users className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Synchronized Quranic Verse Banner Underneath The Floating Bar */}
      {isPlayingQuran && (
        <div className="pointer-events-auto flex items-center justify-center gap-2 px-5 py-2 rounded-2xl bg-burgundy-950/90 backdrop-blur-md border border-gold-500/40 shadow-xl max-w-lg w-full text-center transition-all duration-500 animate-fade-in">
          <BookOpen className="w-4 h-4 text-gold-400 flex-shrink-0 animate-pulse" />
          <p className="font-arabic text-xs sm:text-sm text-gold-100 font-semibold truncate tracking-wide">
            « وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً »
          </p>
        </div>
      )}
    </aside>
  );
}
