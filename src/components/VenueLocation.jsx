import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Car, Phone } from 'lucide-react';

export default function VenueLocation({ lang = 'en' }) {
  const [copied, setCopied] = useState(false);

  const venueInfo = {
    nameEn: 'The Grand Pavilion & Crystal Ballroom',
    nameAr: 'قصر الكريستال الملكي والحدائق الملكية',
    addressEn: '777 Grand Royal Avenue, Luxury Boulevard, Suite 100',
    addressAr: 'شارع القصر الملكي ٧٧٧، حي السفارات الراقي',
    mapsUrl: 'https://maps.google.com/?q=The+Grand+Palace+Ballroom',
    valetEn: 'Complimentary VIP Valet Parking available at the main entrance',
    valetAr: 'خدمة صف السيارات (فاليه) مجانية ومتاحة عند المدخل الرئيسي',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(venueInfo.addressEn);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="relative py-20 px-4 bg-cream-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-700 text-xs font-marcellus uppercase tracking-[0.25em] mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'موقع الحفل والخريطة' : 'Venue & Location'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-burgundy-900 font-bold">
            {lang === 'ar' ? 'كيفية الوصول إلى القاعة' : 'The Wedding Venue'}
          </h2>
          <p className="font-marcellus text-sm text-burgundy-700/80 mt-2 max-w-md mx-auto">
            {lang === 'ar'
              ? 'موقع متميز يسهل الوصول إليه، ننتظر تشريفكم لنا بكل الحب'
              : 'Located in the heart of the city with seamless accessibility and private valet.'}
          </p>
        </div>

        {/* Venue Information Container */}
        <div className="paper-card rounded-3xl p-6 sm:p-10 shadow-luxury border-gold-500/30 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6 text-start">
              <div>
                <span className="font-marcellus text-xs uppercase tracking-[0.25em] text-gold-700 font-semibold">
                  {lang === 'ar' ? 'المكان المحدد' : 'Official Venue'}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-burgundy-950 font-bold mt-1">
                  {lang === 'ar' ? venueInfo.nameAr : venueInfo.nameEn}
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-gold-500/20 text-start">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-marcellus text-sm text-burgundy-900 font-medium">
                      {lang === 'ar' ? venueInfo.addressAr : venueInfo.addressEn}
                    </p>
                    <button
                      onClick={handleCopy}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold-700 hover:text-gold-900 font-sans font-medium transition"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-medium">
                            {lang === 'ar' ? 'تم نسخ العنوان!' : 'Address Copied!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'نسخ العنوان' : 'Copy Address'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Valet Service Note */}
              <div className="flex items-center gap-3 text-start p-3.5 rounded-xl bg-gold-500/10 border border-gold-500/25">
                <Car className="w-5 h-5 text-gold-600 flex-shrink-0" />
                <p className="font-marcellus text-xs text-burgundy-900">
                  {lang === 'ar' ? venueInfo.valetAr : venueInfo.valetEn}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                <a
                  href={venueInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-marcellus text-sm uppercase tracking-wider font-semibold"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'فتح في خرائط Google' : 'Get Directions (Google Maps)'}</span>
                </a>
              </div>
            </div>

            {/* Right Map Mockup / Interactive Frame */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-gold-500/40 shadow-inner bg-cream-200">
                {/* Embed Map Mockup with interactive controls */}
                <iframe
                  title="Venue Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.21557321253!2d-73.98784492348386!3d40.75253893483984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  className="w-full h-full border-0 filter contrast-[1.05] brightness-[0.98]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Floating Map Pin Badge */}
                <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-xl bg-burgundy-950/85 backdrop-blur-md border border-gold-500/40 text-white flex items-center gap-2 shadow-lg">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-400 animate-ping" />
                  <span className="font-serif text-xs text-gold-200 font-medium">
                    Kenan & Sidra • The Grand Pavilion
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
