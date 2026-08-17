import React, { useState } from 'react';
import { Eye, X, Sparkles, Heart } from 'lucide-react';

export default function ImageShowcase({ lang = 'en' }) {
  const [activeImage, setActiveImage] = useState(null);

  const images = [
    {
      id: 1,
      src: '/images/wedding_rings.jpg',
      title: lang === 'ar' ? 'عهد وميثاق أبدي' : 'The Sacred Vow',
      subtitle: lang === 'ar' ? 'خواتم الزفاف وتفاصيل الذهب الخالص' : 'Hands with Golden Rings',
      badge: lang === 'ar' ? 'خواتم الزفاف' : 'The Rings',
      aspect: 'aspect-[4/3]',
      featured: true,
    },
    {
      id: 2,
      src: '/images/venue_ballroom.jpg',
      title: lang === 'ar' ? 'القاعة الملكية الكبرى' : 'The Grand Ballroom',
      subtitle: lang === 'ar' ? 'أجواء استثنائية تحت أضواء الثريات' : 'Crystal Chandeliers & Warm Ambiance',
      badge: lang === 'ar' ? 'الموقع' : 'The Venue',
      aspect: 'aspect-[16/10]',
      featured: false,
    },
    {
      id: 3,
      src: '/images/wedding_floral.jpg',
      title: lang === 'ar' ? 'نفحات الزهور والشموع' : 'Floral & Candlelight',
      subtitle: lang === 'ar' ? 'تفاصيل الورود البيضاء والأناقة الكلاسيكية' : 'Fine Stationery & White Peonies',
      badge: lang === 'ar' ? 'الأجواء' : 'Aesthetics',
      aspect: 'aspect-[4/3]',
      featured: false,
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-cream-50 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-700 text-xs font-marcellus uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'لمحات من الحكاية' : 'Love & Elegance'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-burgundy-900 font-bold">
            {lang === 'ar' ? 'معرض الذكريات والجمال' : 'Our Story in Moments'}
          </h2>
          <p className="font-marcellus text-sm text-burgundy-700/80 mt-2 max-w-md mx-auto">
            {lang === 'ar'
              ? 'تفاصيل رقيقة تحكي بداية عهد جديد مفعم بالمودة والرحمة'
              : 'Cherished moments capturing the romance, warmth, and timeless grace of our union.'}
          </p>
        </div>

        {/* Featured Card (The Rings) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Main Hero Photo: Hands with Rings */}
          <div className="md:col-span-12 group relative rounded-3xl overflow-hidden shadow-luxury border border-gold-500/30 bg-white cursor-pointer"
               onClick={() => setActiveImage(images[0])}>
            <div className="relative aspect-[16/10] sm:aspect-[21/10] w-full overflow-hidden">
              <img
                src={images[0].src}
                alt={images[0].title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Glassmorphism gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/85 via-burgundy-950/25 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95" />

              {/* Tag Badge */}
              <div className="absolute top-4 left-4 z-10 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-gold-500/40 text-burgundy-900 font-marcellus text-xs uppercase tracking-widest shadow-sm">
                {images[0].badge}
              </div>

              {/* Bottom Caption & Eye Trigger */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between z-10">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                    {images[0].title}
                  </h3>
                  <p className="text-gold-200/90 font-marcellus text-xs sm:text-sm mt-1">
                    {images[0].subtitle}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white transition-transform group-hover:scale-110">
                  <Eye className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Photo 1: Venue Ballroom */}
          <div className="md:col-span-7 group relative rounded-3xl overflow-hidden shadow-luxury border border-gold-500/30 bg-white cursor-pointer"
               onClick={() => setActiveImage(images[1])}>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={images[1].src}
                alt={images[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-gold-500/40 text-burgundy-900 font-marcellus text-xs uppercase tracking-widest">
                {images[1].badge}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 z-10">
                <h3 className="font-serif text-xl text-white font-medium">{images[1].title}</h3>
                <p className="text-gold-200/90 font-marcellus text-xs mt-0.5">{images[1].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Secondary Photo 2: Floral Decor */}
          <div className="md:col-span-5 group relative rounded-3xl overflow-hidden shadow-luxury border border-gold-500/30 bg-white cursor-pointer"
               onClick={() => setActiveImage(images[2])}>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={images[2].src}
                alt={images[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-gold-500/40 text-burgundy-900 font-marcellus text-xs uppercase tracking-widest">
                {images[2].badge}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 z-10">
                <h3 className="font-serif text-xl text-white font-medium">{images[2].title}</h3>
                <p className="text-gold-200/90 font-marcellus text-xs mt-0.5">{images[2].subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-burgundy-950/90 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden border border-gold-500/40 bg-burgundy-900 p-2 shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-gold-600 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="p-4 text-center">
              <h4 className="font-serif text-xl text-cream-100 font-semibold">{activeImage.title}</h4>
              <p className="font-marcellus text-xs text-gold-300 mt-1">{activeImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
