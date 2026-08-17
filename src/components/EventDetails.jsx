import React from 'react';
import { Calendar, Clock, Sparkles, Shirt, Award, Download } from 'lucide-react';

export default function EventDetails({ lang = 'en' }) {
  const scheduleItems = [
    {
      time: '07:00 PM',
      timeAr: '٠٧:٠٠ م',
      title: lang === 'ar' ? 'استقبال الضيوف والضيافة العربية' : 'Welcome Reception & Arabic Hospitality',
      description: lang === 'ar' ? 'الترحيب بالأهل والأحبة وتقديم المشروبات المنعشة والمقبلات الشامية الفاخرة' : 'Welcoming guests with refreshing signature beverages & Levantine delicacies',
    },
    {
      time: '08:00 PM',
      timeAr: '٠٨:٠٠ م',
      title: lang === 'ar' ? 'العراضة الشامية الأصيلة وعقد القران' : 'Traditional Syrian Arada & Sacred Ceremony',
      description: lang === 'ar' ? 'زفة العروسين على وقع أهازيج العراضة السورية التراثية ومباركة الزواج' : 'The royal grand entrance with authentic Syrian Arada chants and marriage ceremony',
    },
    {
      time: '08:45 PM',
      timeAr: '٠٨:٤٥ م',
      title: lang === 'ar' ? 'مأدبة العشاء الملكي' : 'Royal Banquet Dinner',
      description: lang === 'ar' ? 'بوفيه عشاء فاخر وتشكيلة أطباق شهية ترضي كافة الأذواق' : 'An exquisite multi-course royal dinner banquet',
    },
    {
      time: '10:30 PM',
      timeAr: '١٠:٣٠ م',
      title: lang === 'ar' ? 'تقطيع كعكة الزفاف والاحتفال' : 'Cake Cutting & Celebration',
      description: lang === 'ar' ? 'مشاركة اللحظات الحلوة، الصور التذكارية والوداع الدافئ' : 'Sweet cake cutting, photography moments, and joyful send-off',
    },
  ];

  // Helper to download .ics calendar file
  const handleDownloadICS = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Kenan & Sidra//Wedding Invitation//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:wedding-kenan-sidra-20260919@invitation.com
DTSTAMP:20260818T000000Z
DTSTART:20260919T170000Z
DTEND:20260919T230000Z
SUMMARY:Wedding of Kenan & Sidra
DESCRIPTION:You are cordially invited to celebrate the union and wedding of Kenan & Sidra at The Grand Pavilion.
LOCATION:The Grand Pavilion & Crystal Gardens, 777 Grand Boulevard
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Kenan_and_Sidra_Wedding.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Google Calendar URL
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+of+Kenan+%26+Sidra&dates=20260919T190000/20260920T010000&details=Wedding+Celebration+of+Kenan+and+Sidra&location=The+Grand+Pavilion+and+Gardens`;

  return (
    <section className="relative py-20 px-4 bg-cream-100">
      <div className="max-w-3xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-700 text-xs font-marcellus uppercase tracking-[0.25em] mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'برنامج الحفل والمواعيد' : 'Itinerary & Program'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-burgundy-900 font-bold">
            {lang === 'ar' ? 'تفاصيل الأمسية المباركة' : 'Event Schedule & Attire'}
          </h2>
          <p className="font-marcellus text-sm text-burgundy-700/80 mt-2 max-w-md mx-auto">
            {lang === 'ar'
              ? 'يسعدنا حضوركم في المواعيد المحددة لنستمتع بكل لحظة من هذا اليوم الاستثنائي'
              : 'Join us as we share each milestone of our celebration together.'}
          </p>
        </div>

        {/* Itinerary Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-gold-500/30 space-y-8 my-10 ml-2 sm:ml-4">
          {scheduleItems.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-cream-50 border-2 border-gold-600 flex items-center justify-center group-hover:scale-125 group-hover:bg-gold-500 transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-burgundy-900" />
              </div>

              {/* Event Content Card */}
              <div className="paper-card rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-luxury">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-cinzel text-sm sm:text-base font-bold text-gold-700 tracking-wider flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gold-600" />
                    {lang === 'ar' ? item.timeAr : item.time}
                  </span>
                  <span className="text-[10px] uppercase font-marcellus tracking-widest text-burgundy-600/70 bg-gold-500/10 px-2.5 py-0.5 rounded-full">
                    {lang === 'ar' ? `المحطة ٠${idx + 1}` : `Stage 0${idx + 1}`}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-burgundy-950 font-semibold">
                  {item.title}
                </h3>
                <p className="font-marcellus text-xs sm:text-sm text-burgundy-800/80 mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dress Code Card */}
        <div className="my-10 paper-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 border-gold-500/30">
          <div className="w-16 h-16 rounded-2xl bg-burgundy-900 text-gold-400 flex items-center justify-center flex-shrink-0 shadow-md">
            <Shirt className="w-8 h-8" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-0.5 rounded-full bg-gold-500/15 text-gold-700 font-marcellus text-xs uppercase tracking-widest mb-1.5">
              {lang === 'ar' ? 'قواعد اللباس' : 'Dress Code'}
            </div>
            <h4 className="font-serif text-xl text-burgundy-950 font-bold">
              {lang === 'ar' ? 'ملابس رسمية أنيقة (Black Tie / Formal Elegance)' : 'Formal Black Tie & Elegant Evening Attire'}
            </h4>
            <p className="font-marcellus text-xs sm:text-sm text-burgundy-800/80 mt-1">
              {lang === 'ar'
                ? 'نتطلع لرؤيتكم بأبهى حلة تليق بفخامة هذه الليلة السعيدة.'
                : 'Gentlemen: Tuxedo or Formal Dark Suit • Ladies: Elegant Evening Gown or Formal Attire.'}
            </p>
          </div>
        </div>

        {/* Add to Calendar Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={handleDownloadICS}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gold-500/40 text-burgundy-900 font-marcellus text-xs uppercase tracking-wider shadow-sm hover:bg-gold-500/10 hover:border-gold-500 transition"
          >
            <Download className="w-4 h-4 text-gold-600" />
            <span>{lang === 'ar' ? 'تحميل إلى التقويم (iCal / Apple)' : 'Download to Apple / Outlook (.ics)'}</span>
          </button>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gold-500/40 text-burgundy-900 font-marcellus text-xs uppercase tracking-wider shadow-sm hover:bg-gold-500/10 hover:border-gold-500 transition"
          >
            <Calendar className="w-4 h-4 text-gold-600" />
            <span>{lang === 'ar' ? 'إضافة إلى تقويم Google' : 'Add to Google Calendar'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
