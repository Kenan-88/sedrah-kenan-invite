import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Download,
  Printer,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  QrCode,
  Lock,
  Unlock,
  X,
  Sparkles,
  Heart,
  Calendar,
  MessageSquare,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { getRSVPs, saveRSVP, toggleCheckInStatus, deleteRSVPEntry, isSupabaseConfigured } from '../utils/supabase';

// Default initial demo guests if empty
const INITIAL_GUESTS = [
  {
    id: '1',
    fullName: 'أحمد المنصور وعائلته',
    attending: 'yes',
    guestCount: 3,
    dietary: 'حلال',
    message: 'ألف ألف مبارك لكنان وسدرة، بارك الله لكما وجمع بينكما في خير وسعادة دامت دياركم عامرة بالأفراح.',
    ticketCode: 'KS-782910',
    submittedAt: '2026-08-16T14:30:00.000Z',
    checkedIn: false,
  },
  {
    id: '2',
    fullName: 'الدكتور طارق العلي',
    attending: 'yes',
    guestCount: 2,
    dietary: 'None',
    message: 'مبارك للعروسين الغاليين وبالرفاه والبنين يا رب.',
    ticketCode: 'KS-451298',
    submittedAt: '2026-08-16T18:15:00.000Z',
    checkedIn: true,
  },
  {
    id: '3',
    fullName: 'سامر الحلبي',
    attending: 'yes',
    guestCount: 1,
    dietary: 'None',
    message: 'فرحتنا فيكن ما بتنوصف، منورين يا عرسان!',
    ticketCode: 'KS-918234',
    submittedAt: '2026-08-17T09:40:00.000Z',
    checkedIn: false,
  },
  {
    id: '4',
    fullName: 'المهندس رامي الشريف',
    attending: 'no',
    guestCount: 0,
    dietary: 'None',
    message: 'نعتذر عن عدم الحضور لتواجدنا خارج البلاد، قلوبنا معكم وألف مبروك.',
    ticketCode: 'KS-334512',
    submittedAt: '2026-08-17T11:20:00.000Z',
    checkedIn: false,
  }
];

export default function AdminGuestDashboard({ isOpen, onClose, lang = 'ar' }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [guests, setGuests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all' | 'yes' | 'no' | 'checkedIn'
  const [selectedPass, setSelectedPass] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newGuest, setNewGuest] = useState({
    fullName: '',
    attending: 'yes',
    guestCount: 2,
    message: '',
  });

  // Load guests from Supabase / localStorage
  const loadGuestData = async () => {
    try {
      const data = await getRSVPs();
      if (data && data.length > 0) {
        setGuests(data);
      } else {
        const stored = localStorage.getItem('kenan_sidra_all_guests');
        if (stored) {
          setGuests(JSON.parse(stored));
        } else {
          localStorage.setItem('kenan_sidra_all_guests', JSON.stringify(INITIAL_GUESTS));
          setGuests(INITIAL_GUESTS);
        }
      }
    } catch (e) {
      setGuests(INITIAL_GUESTS);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadGuestData();
    }
  }, [isOpen]);

  // PIN Verification (Default PIN: 2026 or 1234)
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pin === '2026' || pin === '1234' || pin === 'kenan') {
      setIsAuthenticated(true);
      setPinError('');
      loadGuestData();
    } else {
      setPinError(lang === 'ar' ? 'رمز الدخول غير صحيح (جرب 2026)' : 'Incorrect PIN (try 2026)');
    }
  };

  // Toggle Guest Check-in status at wedding door
  const toggleCheckIn = async (id) => {
    const current = guests.find((g) => g.id === id);
    const newStatus = !current?.checkedIn;
    const updated = await toggleCheckInStatus(id, newStatus);
    if (updated && updated.length > 0) {
      setGuests(updated);
    } else {
      setGuests((prev) => prev.map((g) => (g.id === id ? { ...g, checkedIn: newStatus } : g)));
    }
  };

  // Delete Guest
  const handleDeleteGuest = async (id) => {
    if (window.confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المسجل؟' : 'Delete this RSVP entry?')) {
      const updated = await deleteRSVPEntry(id);
      if (updated) {
        setGuests(updated);
      } else {
        setGuests((prev) => prev.filter((g) => g.id !== id));
      }
    }
  };

  // Add Manual Guest
  const handleAddGuest = async (e) => {
    e.preventDefault();
    if (!newGuest.fullName.trim()) return;

    const entry = {
      fullName: newGuest.fullName,
      attending: newGuest.attending,
      guestCount: newGuest.attending === 'yes' ? parseInt(newGuest.guestCount, 10) : 0,
      dietary: 'None',
      message: newGuest.message || 'تمت الإضافة يدوياً بواسطة العروسين',
      ticketCode: `KS-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toISOString(),
      checkedIn: false,
    };

    const saved = await saveRSVP(entry);
    setGuests((prev) => [saved, ...prev]);
    setShowAddModal(false);
    setNewGuest({ fullName: '', attending: 'yes', guestCount: 2, message: '' });

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}
  };

  // Export to CSV Spreadsheet
  const handleExportCSV = () => {
    const headers = ['رقم البطاقة (Ticket Code)', 'الاسم الكامل (Full Name)', 'حالة الحضور (Status)', 'عدد الأفراد (Guests)', 'تم تسجيل الدخول بالباب (Checked-in)', 'الرسالة (Message)', 'تاريخ التسجيل (Date)'];
    const rows = guests.map((g) => [
      g.ticketCode,
      `"${g.fullName.replace(/"/g, '""')}"`,
      g.attending === 'yes' ? 'حاضر (Attending)' : 'معتذر (Declined)',
      g.attending === 'yes' ? g.guestCount : 0,
      g.checkedIn ? 'نعم (Yes)' : 'لا (No)',
      `"${(g.message || '').replace(/"/g, '""')}"`,
      new Date(g.submittedAt).toLocaleDateString('ar-SA'),
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `قائمة_مدعوين_زفاف_كنان_وسدرة_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered Guests
  const filteredGuests = guests.filter((g) => {
    const matchesSearch =
      g.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.ticketCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.message && g.message.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterStatus === 'yes') return g.attending === 'yes';
    if (filterStatus === 'no') return g.attending === 'no';
    if (filterStatus === 'checkedIn') return g.checkedIn === true;
    return true;
  });

  // Calculate Metrics
  const attendingGuestsList = guests.filter((g) => g.attending === 'yes');
  const totalConfirmedPeople = attendingGuestsList.reduce((acc, g) => acc + (parseInt(g.guestCount, 10) || 1), 0);
  const totalCheckedInPeople = attendingGuestsList.filter((g) => g.checkedIn).reduce((acc, g) => acc + (parseInt(g.guestCount, 10) || 1), 0);
  const totalDeclined = guests.filter((g) => g.attending === 'no').length;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-burgundy-950/85 backdrop-blur-lg overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-gradient-to-b from-cream-50 to-cream-100 rounded-3xl border-2 border-gold-500/50 shadow-2xl p-5 sm:p-8 text-burgundy-950 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 sm:left-6 z-20 w-9 h-9 rounded-full bg-burgundy-900/10 hover:bg-burgundy-900 text-burgundy-900 hover:text-white flex items-center justify-center transition"
          title="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. Login / PIN Protection Screen */}
        {!isAuthenticated ? (
          <div className="py-12 px-4 max-w-sm mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-burgundy-900 text-gold-400 mx-auto flex items-center justify-center shadow-lg border border-gold-500/40">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-burgundy-950 font-bold">
                {lang === 'ar' ? 'لوحة تحكم العروسين' : 'Couple & Organizer Dashboard'}
              </h3>
              <p className="font-marcellus text-xs sm:text-sm text-burgundy-800/80 mt-1">
                {lang === 'ar'
                  ? 'يرجى إدخال رمز الأمان للاطلاع على قائمة المدعوين والبطاقات الرقمية'
                  : 'Enter PIN code to manage wedding RSVPs and Digital Passes'}
              </p>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="password"
                  autoFocus
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder={lang === 'ar' ? 'أدخل الرمز (مثال: 2026)' : 'Enter PIN (e.g. 2026)'}
                  className="w-full text-center py-3.5 px-4 rounded-xl border border-gold-500/50 bg-white font-mono text-xl tracking-widest text-burgundy-950 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              {pinError && <p className="text-red-600 text-xs font-sans font-medium">{pinError}</p>}

              <button
                type="submit"
                className="btn-gold w-full py-3.5 rounded-xl font-marcellus text-sm uppercase tracking-wider font-bold shadow-md cursor-pointer"
              >
                {lang === 'ar' ? 'فتح لوحة المدعوين' : 'Unlock Dashboard'}
              </button>

              <p className="text-[11px] text-burgundy-700/60 font-mono">
                {lang === 'ar' ? 'رمز الأمان الافتراضي: 2026' : 'Default Security PIN: 2026'}
              </p>
            </form>
          </div>
        ) : (
          /* 2. Main Organizer Dashboard */
          <div className="flex flex-col h-full overflow-hidden space-y-6">
            {/* Top Bar Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold-500/30 pb-4 pr-10">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-burgundy-900 text-gold-400 flex items-center justify-center font-cinzel text-xs font-bold">
                    K&S
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-burgundy-950">
                    {lang === 'ar' ? 'كشف حضور زفاف كنان & سدرة' : 'Kenan & Sidra Wedding Guest List'}
                  </h3>
                </div>
                <p className="font-marcellus text-xs text-gold-800 font-semibold mt-0.5">
                  {lang === 'ar' ? 'إدارة بطاقات الدخول الرقمية وأعداد المقاعد المحجوزة' : 'Live RSVP & Digital VIP Pass Manager'}
                </p>
              </div>

              {/* Action Buttons (Export, Add, Print) */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn-gold px-3.5 py-2 rounded-xl text-xs font-marcellus font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إضافة ضيف يدوياً' : 'Add Guest'}</span>
                </button>

                <button
                  onClick={handleExportCSV}
                  className="px-3.5 py-2 rounded-xl bg-white border border-gold-500/50 hover:bg-gold-500/10 text-burgundy-900 text-xs font-marcellus font-semibold flex items-center gap-1.5 transition shadow-sm"
                  title="تحميل كشف كامل بصيغة Excel / CSV"
                >
                  <Download className="w-4 h-4 text-gold-700" />
                  <span>{lang === 'ar' ? 'تصدير Excel' : 'Export CSV'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="p-2 rounded-xl bg-white border border-gold-500/40 hover:bg-gold-500/10 text-burgundy-900 transition shadow-sm"
                  title="طباعة"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stat Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 flex-shrink-0">
              <div className="paper-card rounded-2xl p-4 border border-gold-500/40 text-center bg-white/80">
                <p className="font-marcellus text-[11px] text-burgundy-700 font-semibold uppercase tracking-wider">
                  {lang === 'ar' ? 'إجمالي الحضور المؤكد' : 'Total Confirmed Guests'}
                </p>
                <h4 className="font-cinzel text-2xl sm:text-3xl font-bold text-burgundy-900 mt-1">
                  {totalConfirmedPeople} <span className="text-xs font-marcellus text-gold-700">{lang === 'ar' ? 'شخص' : 'People'}</span>
                </h4>
              </div>

              <div className="paper-card rounded-2xl p-4 border border-gold-500/40 text-center bg-white/80">
                <p className="font-marcellus text-[11px] text-burgundy-700 font-semibold uppercase tracking-wider">
                  {lang === 'ar' ? 'بطاقات الدخول الصادرة' : 'RSVPs / Passes'}
                </p>
                <h4 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-700 mt-1">
                  {attendingGuestsList.length} <span className="text-xs font-marcellus text-burgundy-800">{lang === 'ar' ? 'عائلة/دعوة' : 'Passes'}</span>
                </h4>
              </div>

              <div className="paper-card rounded-2xl p-4 border border-gold-500/40 text-center bg-emerald-50/70">
                <p className="font-marcellus text-[11px] text-emerald-800 font-semibold uppercase tracking-wider">
                  {lang === 'ar' ? 'تم تسجيل دخولهم بالباب' : 'Checked-in at Door'}
                </p>
                <h4 className="font-cinzel text-2xl sm:text-3xl font-bold text-emerald-700 mt-1">
                  {totalCheckedInPeople} <span className="text-xs font-marcellus text-emerald-800">{lang === 'ar' ? 'وصلوا' : 'Arrived'}</span>
                </h4>
              </div>

              <div className="paper-card rounded-2xl p-4 border border-gold-500/40 text-center bg-rose-50/70">
                <p className="font-marcellus text-[11px] text-rose-800 font-semibold uppercase tracking-wider">
                  {lang === 'ar' ? 'المعتذرون' : 'Declined'}
                </p>
                <h4 className="font-cinzel text-2xl sm:text-3xl font-bold text-rose-700 mt-1">
                  {totalDeclined} <span className="text-xs font-marcellus text-rose-800">{lang === 'ar' ? 'اعتذار' : 'Declined'}</span>
                </h4>
              </div>
            </div>

            {/* Search & Filter Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              {/* Search Bar */}
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-gold-600">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'ar' ? 'ابحث باسم الضيف أو رقم البطاقة (KS-XXXXXX)...' : 'Search guest name or pass number...'}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-white border border-gold-500/40 text-sm text-burgundy-950 placeholder-burgundy-900/40 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-burgundy-900/10 border border-gold-500/30 text-xs font-marcellus">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1.5 rounded-lg transition ${filterStatus === 'all' ? 'bg-burgundy-900 text-gold-300 font-bold shadow-sm' : 'text-burgundy-900 hover:bg-white/50'}`}
                >
                  {lang === 'ar' ? 'الكل' : 'All'} ({guests.length})
                </button>
                <button
                  onClick={() => setFilterStatus('yes')}
                  className={`px-3 py-1.5 rounded-lg transition ${filterStatus === 'yes' ? 'bg-burgundy-900 text-gold-300 font-bold shadow-sm' : 'text-burgundy-900 hover:bg-white/50'}`}
                >
                  {lang === 'ar' ? 'المؤكدون' : 'Attending'} ({attendingGuestsList.length})
                </button>
                <button
                  onClick={() => setFilterStatus('checkedIn')}
                  className={`px-3 py-1.5 rounded-lg transition ${filterStatus === 'checkedIn' ? 'bg-emerald-700 text-white font-bold shadow-sm' : 'text-burgundy-900 hover:bg-white/50'}`}
                >
                  {lang === 'ar' ? 'بالقاعة الآن ✅' : 'Arrived'}
                </button>
                <button
                  onClick={() => setFilterStatus('no')}
                  className={`px-3 py-1.5 rounded-lg transition ${filterStatus === 'no' ? 'bg-rose-700 text-white font-bold shadow-sm' : 'text-burgundy-900 hover:bg-white/50'}`}
                >
                  {lang === 'ar' ? 'المعتذرون' : 'Declined'} ({totalDeclined})
                </button>
              </div>
            </div>

            {/* Guest Cards / Table List (Scrollable) */}
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 border border-gold-500/30 rounded-2xl p-2 bg-white/60">
              {filteredGuests.length === 0 ? (
                <div className="text-center py-12 text-burgundy-700/60 font-marcellus text-sm">
                  {lang === 'ar' ? 'لم يتم العثور على أي نتائج تطابق البحث' : 'No guests match your search criteria'}
                </div>
              ) : (
                filteredGuests.map((guest) => (
                  <div
                    key={guest.id}
                    className={`p-4 rounded-2xl border transition-all flex flex-wrap items-center justify-between gap-4 ${
                      guest.checkedIn
                        ? 'bg-emerald-50/80 border-emerald-400/60'
                        : guest.attending === 'yes'
                        ? 'bg-white border-gold-500/40 hover:shadow-md'
                        : 'bg-rose-50/60 border-rose-200 opacity-75'
                    }`}
                  >
                    {/* Left details */}
                    <div className="flex items-start gap-3 min-w-[220px]">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                          guest.attending === 'yes'
                            ? 'bg-gold-500/20 border border-gold-500 text-burgundy-900'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {guest.attending === 'yes' ? <Users className="w-5 h-5 text-gold-700" /> : <XCircle className="w-5 h-5 text-rose-500" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-serif text-base sm:text-lg font-bold text-burgundy-950">
                            {guest.fullName}
                          </h5>
                          {guest.checkedIn && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold font-sans">
                              {lang === 'ar' ? 'تم الدخول ✅' : 'Checked In'}
                            </span>
                          )}
                        </div>

                        {/* Ticket Code & Count */}
                        <div className="flex flex-wrap items-center gap-2 mt-1 font-mono text-xs text-burgundy-800">
                          <span className="bg-burgundy-950 text-gold-300 px-2 py-0.5 rounded font-bold">
                            {guest.ticketCode}
                          </span>
                          {guest.attending === 'yes' && (
                            <span className="bg-gold-500/20 text-burgundy-950 px-2 py-0.5 rounded font-bold font-marcellus">
                              {lang === 'ar' ? `المقاعد: ${guest.guestCount} أشخاص` : `Seats: ${guest.guestCount}`}
                            </span>
                          )}
                          <span className="text-burgundy-600/70 text-[11px] font-sans">
                            {new Date(guest.submittedAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        {/* Personal Message */}
                        {guest.message && (
                          <p className="mt-1.5 text-xs text-burgundy-800/80 italic font-arabic max-w-md bg-gold-500/10 p-2 rounded-lg border border-gold-500/20">
                            "{guest.message}"
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Action buttons */}
                    <div className="flex items-center gap-2 mr-auto sm:mr-0">
                      {guest.attending === 'yes' && (
                        <>
                          {/* Door Check-in Toggle button */}
                          <button
                            onClick={() => toggleCheckIn(guest.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-marcellus font-bold flex items-center gap-1 transition ${
                              guest.checkedIn
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                : 'bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-50'
                            }`}
                            title="تسجيل دخول الضيف عند الباب"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>{guest.checkedIn ? (lang === 'ar' ? 'حاضر بالقاعة' : 'Checked In') : (lang === 'ar' ? 'تسجيل الدخول' : 'Check In')}</span>
                          </button>

                          {/* View Pass Modal Trigger */}
                          <button
                            onClick={() => setSelectedPass(guest)}
                            className="p-2 rounded-xl bg-white border border-gold-500/40 hover:bg-gold-500/15 text-burgundy-900 transition"
                            title="عرض وطباعة بطاقة الدخول الرقمية"
                          >
                            <QrCode className="w-4 h-4 text-gold-700" />
                          </button>
                        </>
                      )}

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteGuest(guest.id)}
                        className="p-2 rounded-xl bg-white border border-red-200 hover:bg-red-50 text-red-600 transition"
                        title="حذف من الكشف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3. Add Guest Manually Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="relative max-w-md w-full bg-cream-50 rounded-3xl p-6 border-2 border-gold-500 shadow-2xl text-burgundy-950"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-serif text-xl font-bold mb-4 text-burgundy-950">
              {lang === 'ar' ? 'إضافة ضيف إلى الكشف يدوياً' : 'Add Guest Manually'}
            </h4>

            <form onSubmit={handleAddGuest} className="space-y-4">
              <div>
                <label className="block text-xs font-marcellus uppercase tracking-wider font-bold mb-1">
                  {lang === 'ar' ? 'اسم الضيف / العائلة' : 'Full Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={newGuest.fullName}
                  onChange={(e) => setNewGuest({ ...newGuest, fullName: e.target.value })}
                  placeholder={lang === 'ar' ? 'مثال: الأستاذ عماد الشامي' : 'Guest Name'}
                  className="w-full p-3 rounded-xl border border-gold-500/40 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-marcellus uppercase tracking-wider font-bold mb-1">
                  {lang === 'ar' ? 'حالة الحضور' : 'Attendance'}
                </label>
                <select
                  value={newGuest.attending}
                  onChange={(e) => setNewGuest({ ...newGuest, attending: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gold-500/40 bg-white text-sm"
                >
                  <option value="yes">{lang === 'ar' ? 'حاضر (مؤكد)' : 'Attending'}</option>
                  <option value="no">{lang === 'ar' ? 'معتذر' : 'Declined'}</option>
                </select>
              </div>

              {newGuest.attending === 'yes' && (
                <div>
                  <label className="block text-xs font-marcellus uppercase tracking-wider font-bold mb-1">
                    {lang === 'ar' ? 'عدد المقاعد المحجوزة' : 'Number of Seats'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newGuest.guestCount}
                    onChange={(e) => setNewGuest({ ...newGuest, guestCount: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gold-500/40 bg-white text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-marcellus uppercase tracking-wider font-bold mb-1">
                  {lang === 'ar' ? 'ملاحظات / رسالة' : 'Notes'}
                </label>
                <input
                  type="text"
                  value={newGuest.message}
                  onChange={(e) => setNewGuest({ ...newGuest, message: e.target.value })}
                  placeholder={lang === 'ar' ? 'أصدقاء العريس، عائلة الخال...' : 'Notes'}
                  className="w-full p-3 rounded-xl border border-gold-500/40 bg-white text-sm"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-gold flex-1 py-3 rounded-xl font-marcellus text-xs uppercase tracking-wider font-bold"
                >
                  {lang === 'ar' ? 'تأكيد وإصدار البطاقة' : 'Issue Pass'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-3 rounded-xl border border-burgundy-900/20 text-xs font-marcellus hover:bg-black/5"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Digital VIP Pass Inspect / Print Modal */}
      {selectedPass && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          onClick={() => setSelectedPass(null)}
        >
          <div
            className="relative max-w-sm w-full bg-gradient-to-b from-cream-50 to-cream-100 rounded-3xl p-6 border-2 border-gold-500 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Monogram Seal */}
            <div className="w-12 h-12 rounded-full border border-gold-500 bg-white mx-auto flex items-center justify-center mb-3 shadow-sm">
              <span className="font-cinzel text-sm font-bold text-burgundy-950">K&S</span>
            </div>

            <div className="font-marcellus text-[10px] uppercase tracking-[0.3em] text-gold-700">
              {lang === 'ar' ? 'بطاقة دخول رقمية لكبار الشخصيات' : 'Digital VIP Guest Pass'}
            </div>
            <h4 className="font-serif text-2xl text-burgundy-950 font-bold mt-1">
              {selectedPass.fullName}
            </h4>
            <p className="font-marcellus text-xs text-burgundy-800/80">
              {lang === 'ar' ? `المقاعد المخصصة: ${selectedPass.guestCount} أشخاص` : `Reserved Seats: ${selectedPass.guestCount} Guest(s)`}
            </p>

            {/* QR Code */}
            <div className="my-5 p-4 bg-white rounded-2xl border border-gold-500/30 max-w-[160px] mx-auto shadow-inner flex flex-col items-center">
              <div className="w-28 h-28 bg-burgundy-950 p-2 rounded-xl flex items-center justify-center text-white">
                <QrCode className="w-24 h-24 text-gold-400" />
              </div>
              <span className="font-mono text-xs text-burgundy-900 mt-2 font-bold tracking-wider">
                {selectedPass.ticketCode}
              </span>
            </div>

            <div className="text-[11px] font-marcellus text-burgundy-800/70">
              {lang === 'ar' ? 'بطاقة حضور حفل زفاف كنان وسدرة • ١٩ سبتمبر ٢٠٢٦' : 'Kenan & Sidra Wedding • Sept 19, 2026'}
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="btn-gold flex-1 py-2.5 rounded-xl text-xs font-marcellus uppercase tracking-widest font-bold flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'طباعة البطاقة' : 'Print Pass'}</span>
              </button>

              <button
                onClick={() => setSelectedPass(null)}
                className="px-4 py-2.5 rounded-xl bg-burgundy-900 text-gold-300 text-xs font-marcellus uppercase tracking-widest hover:bg-burgundy-950 transition"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
