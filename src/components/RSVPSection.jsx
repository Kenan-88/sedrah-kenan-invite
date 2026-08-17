import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { User, CheckCircle2, XCircle, Users, MessageSquare, Sparkles, Heart, QrCode, Check, Send, Download } from 'lucide-react';
import { saveRSVP } from '../utils/supabase';

export default function RSVPSection({ lang = 'en', onOpenAdminDashboard }) {
  const [formData, setFormData] = useState({
    fullName: '',
    attending: 'yes', // 'yes' | 'no'
    guestCount: 1,
    dietary: 'None',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [savedData, setSavedData] = useState(null);
  const [showPassModal, setShowPassModal] = useState(false);
  const [error, setError] = useState('');

  // Load existing RSVP from localStorage on mount
  useEffect(() => {
    try {
      const existing = localStorage.getItem('kenan_sidra_rsvp');
      if (existing) {
        const parsed = JSON.parse(existing);
        setSavedData(parsed);
        setSubmitted(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setError(lang === 'ar' ? 'يرجى كتابة الاسم الكامل' : 'Please enter your full name');
      return;
    }
    setError('');

    const submission = {
      ...formData,
      submittedAt: new Date().toISOString(),
      ticketCode: `KS-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    // Save to Supabase Cloud & LocalStorage
    try {
      localStorage.setItem('kenan_sidra_rsvp', JSON.stringify(submission));
      await saveRSVP(submission);
    } catch (err) {
      console.warn('Submission error', err);
    }

    setSavedData(submission);
    setSubmitted(true);
    setShowPassModal(true);

    // Confetti celebration!
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#ECC86E', '#520e1a', '#FFFFFF'],
      });
    } catch (err) {
      // fallback
    }
  };

  const handleResetRSVP = () => {
    localStorage.removeItem('kenan_sidra_rsvp');
    setSubmitted(false);
    setSavedData(null);
    setShowPassModal(false);
    setFormData({
      fullName: '',
      attending: 'yes',
      guestCount: 1,
      dietary: 'None',
      message: '',
    });
  };

  return (
    <section id="rsvp" className="relative py-24 px-4 bg-cream-100">
      <div className="max-w-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-700 text-xs font-marcellus uppercase tracking-[0.25em] mb-3">
            <Heart className="w-3.5 h-3.5 text-gold-600 fill-gold-600/30" />
            <span>{lang === 'ar' ? 'تأكيد الحضور والرد' : 'RSVP'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-burgundy-900 font-bold">
            {lang === 'ar' ? 'شاركونا فرحة العمر' : 'Kindly Respond'}
          </h2>
          <p className="font-marcellus text-sm text-burgundy-700/80 mt-2 max-w-sm mx-auto">
            {lang === 'ar'
              ? 'يرجى تأكيد الحضور قبل ١ سبتمبر ٢٠٢٦ لتنظيم أماكن الجلوس والضيافة'
              : 'Please confirm your attendance by September 1, 2026 to ensure seating & arrangements.'}
          </p>
        </div>

        {/* Form or Submitted State Card */}
        <div className="paper-card rounded-3xl p-6 sm:p-10 shadow-luxury border-gold-500/30 relative">
          {submitted && savedData ? (
            /* Already Submitted Summary State */
            <div className="text-center py-4 space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-gold-500/15 border-2 border-gold-500 text-gold-700 mx-auto flex items-center justify-center">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif text-2xl text-burgundy-950 font-bold">
                  {lang === 'ar' ? 'شكراً لتأكيد حضوركم!' : 'RSVP Confirmed!'}
                </h3>
                <p className="font-marcellus text-sm text-burgundy-800/80 mt-1">
                  {savedData.attending === 'yes'
                    ? (lang === 'ar'
                        ? `يسعدنا جداً حضورك يا ${savedData.fullName} بمرافقة (${savedData.guestCount}) ضيوف.`
                        : `We are thrilled to celebrate with you, ${savedData.fullName} (${savedData.guestCount} Guest${savedData.guestCount > 1 ? 's' : ''}).`)
                    : (lang === 'ar'
                        ? `سنفتقدكم في هذه الليلة يا ${savedData.fullName}، شكراً لمباركتكم اللطيفة.`
                        : `You will be dearly missed, ${savedData.fullName}. Thank you for your warm wishes.`)}
                </p>
              </div>

              {savedData.attending === 'yes' && (
                <div className="pt-2 flex flex-col gap-3">
                  <button
                    onClick={() => setShowPassModal(true)}
                    className="btn-gold py-3 px-6 rounded-xl font-marcellus text-xs uppercase tracking-widest font-semibold inline-flex items-center justify-center gap-2"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'عرض بطاقة الدخول الرقمية (VIP Pass)' : 'View Digital VIP Guest Pass'}</span>
                  </button>
                </div>
              )}

              <div className="pt-4 border-t border-gold-500/20">
                <button
                  onClick={handleResetRSVP}
                  className="text-xs text-burgundy-600 hover:text-burgundy-900 underline font-marcellus uppercase tracking-wider transition"
                >
                  {lang === 'ar' ? 'تعديل بيانات الحضور' : 'Edit My Response'}
                </button>
              </div>
            </div>
          ) : (
            /* Active RSVP Submission Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-sans text-center">
                  {error}
                </div>
              )}

              {/* Full Name Input */}
              <div>
                <label className="block font-marcellus text-xs uppercase tracking-wider text-burgundy-900 font-semibold mb-2">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-600">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={lang === 'ar' ? 'مثال: أحمد المنصور' : 'e.g. Eleanor Vance'}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-gold-500/30 text-burgundy-950 placeholder-burgundy-900/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition"
                  />
                </div>
              </div>

              {/* Attendance Status (Radio Buttons) */}
              <div>
                <label className="block font-marcellus text-xs uppercase tracking-wider text-burgundy-900 font-semibold mb-2">
                  {lang === 'ar' ? 'هل ستشرفنا بالحضور؟' : 'Will You Be Attending?'} *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: 'yes' })}
                    className={`flex items-center justify-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm font-marcellus uppercase tracking-wider transition ${
                      formData.attending === 'yes'
                        ? 'bg-burgundy-900 text-gold-300 border-gold-500 shadow-md ring-1 ring-gold-400/50'
                        : 'bg-white text-burgundy-800 border-gold-500/30 hover:bg-gold-500/5'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{lang === 'ar' ? 'نعم، بكل سرور' : 'Joyfully Accept'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: 'no' })}
                    className={`flex items-center justify-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm font-marcellus uppercase tracking-wider transition ${
                      formData.attending === 'no'
                        ? 'bg-burgundy-900 text-gold-300 border-gold-500 shadow-md ring-1 ring-gold-400/50'
                        : 'bg-white text-burgundy-800 border-gold-500/30 hover:bg-gold-500/5'
                    }`}
                  >
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>{lang === 'ar' ? 'أعتذر عن الحضور' : 'Regretfully Decline'}</span>
                  </button>
                </div>
              </div>

              {/* Number of Guests (Only if attending = yes) */}
              {formData.attending === 'yes' && (
                <div className="animate-fade-in">
                  <label className="block font-marcellus text-xs uppercase tracking-wider text-burgundy-900 font-semibold mb-2">
                    {lang === 'ar' ? 'عدد الحضور الإجمالي (بما فيهم أنت)' : 'Total Number of Guests'} *
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFormData({ ...formData, guestCount: num })}
                        className={`flex-1 py-2.5 rounded-xl border font-cinzel text-sm font-bold transition ${
                          formData.guestCount === num
                            ? 'bg-gold-500 text-burgundy-950 border-gold-600 shadow-sm'
                            : 'bg-white text-burgundy-900 border-gold-500/30 hover:bg-gold-500/10'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Message for the Couple */}
              <div>
                <label className="block font-marcellus text-xs uppercase tracking-wider text-burgundy-900 font-semibold mb-2">
                  {lang === 'ar' ? 'رسالة مباركة وتمنيات للعروسين' : 'Message for the Couple (Optional)'}
                </label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'ar'
                        ? 'اكتب تهنئتك القلبية لكنان وسدرة...'
                        : 'Share your warm wishes and blessings with Kenan & Sidra...'
                    }
                    className="w-full p-3.5 rounded-xl bg-white border border-gold-500/30 text-burgundy-950 placeholder-burgundy-900/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="btn-gold w-full py-4 px-6 rounded-xl font-marcellus text-sm uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تأكيد تسجيل الحضور' : 'Confirm Attendance'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Warm Note & Admin Organizer Button */}
        <div className="mt-12 text-center space-y-4">
          <div className="text-xs font-marcellus text-burgundy-700/70 tracking-widest uppercase">
            Kenan &amp; Sidra • September 19, 2026 • With Love &amp; Gratitude
          </div>

          {/* Organizer / Admin Button */}
          {onOpenAdminDashboard && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-burgundy-900/10 hover:bg-burgundy-900 hover:text-gold-300 border border-gold-500/30 text-burgundy-900 text-xs font-marcellus transition duration-300 shadow-sm cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-gold-600" />
                <span>{lang === 'ar' ? 'لوحة العروسين: كشف المدعوين والبطاقات الرقمية' : 'Organizer Portal: Guest List & Digital Passes'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Digital VIP Pass Modal */}
      {showPassModal && savedData && savedData.attending === 'yes' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-burgundy-950/90 backdrop-blur-md transition-opacity"
          onClick={() => setShowPassModal(false)}
        >
          <div
            className="relative max-w-sm w-full bg-gradient-to-b from-cream-50 to-cream-100 rounded-3xl p-6 border-2 border-gold-500 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Monogram Seal */}
            <div className="w-12 h-12 rounded-full border border-gold-500 bg-white mx-auto flex items-center justify-center mb-3 shadow-sm">
              <span className="font-cinzel text-sm font-bold text-burgundy-950">K&S</span>
            </div>

            <div className="font-marcellus text-[10px] uppercase tracking-[0.3em] text-gold-700">
              {lang === 'ar' ? 'بطاقة دخول رقمية لكبار الشخصيات' : 'Digital VIP Guest Pass'}
            </div>
            <h4 className="font-serif text-2xl text-burgundy-950 font-bold mt-1">
              {savedData.fullName}
            </h4>
            <p className="font-marcellus text-xs text-burgundy-800/80">
              {lang === 'ar' ? `المقاعد المخصصة: ${savedData.guestCount} شخص` : `Reserved Seats: ${savedData.guestCount} Guest(s)`}
            </p>

            {/* Mock QR Code */}
            <div className="my-5 p-4 bg-white rounded-2xl border border-gold-500/30 max-w-[160px] mx-auto shadow-inner flex flex-col items-center">
              <div className="w-28 h-28 bg-burgundy-950 p-2 rounded-xl flex items-center justify-center text-white">
                <QrCode className="w-24 h-24 text-gold-400" />
              </div>
              <span className="font-mono text-[10px] text-burgundy-900 mt-2 font-bold tracking-wider">
                {savedData.ticketCode}
              </span>
            </div>

            <div className="text-[11px] font-marcellus text-burgundy-800/70">
              {lang === 'ar'
                ? 'يرجى إبراز هذه البطاقة عند بوابة الاستقبال'
                : 'Please present this digital pass at the entrance'}
            </div>

            <button
              onClick={() => setShowPassModal(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-burgundy-900 text-gold-300 text-xs font-marcellus uppercase tracking-widest hover:bg-burgundy-950 transition"
            >
              {lang === 'ar' ? 'إغلاق البطاقة' : 'Close Pass'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
