import React, { useState, useEffect, useRef } from 'react';
import WaxSealIntro from './components/WaxSealIntro';
import HeroSection from './components/HeroSection';
import FormalInvitation from './components/FormalInvitation';
import ImageShowcase from './components/ImageShowcase';
import CountdownTimer from './components/CountdownTimer';
import EventDetails from './components/EventDetails';
import VenueLocation from './components/VenueLocation';
import RSVPSection from './components/RSVPSection';
import FloatingControls from './components/FloatingControls';
import PetalsCanvas from './components/PetalsCanvas';
import AdminGuestDashboard from './components/AdminGuestDashboard';

export default function App() {
  const [hasOpenedIntro, setHasOpenedIntro] = useState(false);
  const [isPlayingQuran, setIsPlayingQuran] = useState(false);
  const [reciter, setReciter] = useState('abdulbasit'); // 'abdulbasit' (default) | 'alafasy'
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [lang, setLang] = useState('ar'); // Default to Arabic for Syrian wedding
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  const audioRef = useRef(null);

  // Reciter MP3 file paths
  const reciterAudioSources = {
    alafasy: '/quran_ar_rum_21.mp3',
    abdulbasit: '/quran_ar_rum_abdulbasit.mp3',
  };

  // Initialize HTML5 Audio Element for Quran Recitation
  useEffect(() => {
    const audio = new Audio();
    audio.src = reciterAudioSources[reciter];
    audio.preload = 'auto';
    audio.volume = 1.0;
    audioRef.current = audio;

    audio.addEventListener('play', () => setIsPlayingQuran(true));
    audio.addEventListener('pause', () => setIsPlayingQuran(false));
    audio.addEventListener('ended', () => setIsPlayingQuran(false));

    return () => {
      audio.pause();
    };
  }, [reciter]);

  const playQuran = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .then(() => setIsPlayingQuran(true))
        .catch((err) => {
          console.warn('Audio playback error', err);
        });
    }
  };

  const handleOpenInvitation = () => {
    setHasOpenedIntro(true);
    // Start Quran recitation smoothly upon opening the wax seal
    playQuran();
  };

  const handleToggleQuran = () => {
    if (audioRef.current) {
      if (isPlayingQuran) {
        audioRef.current.pause();
        setIsPlayingQuran(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlayingQuran(true))
          .catch(() => {});
      }
    }
  };

  const handleChangeReciter = (newReciter) => {
    setReciter(newReciter);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = reciterAudioSources[newReciter];
      audioRef.current.play()
        .then(() => setIsPlayingQuran(true))
        .catch(() => {});
    }
  };

  const handleTogglePetals = () => {
    setPetalsEnabled(!petalsEnabled);
  };

  const handleToggleLang = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-cream-50 text-burgundy-900 selection:bg-gold-500/20 selection:text-burgundy-950 font-sans transition-all duration-500 ${
        lang === 'ar' ? 'font-arabic' : ''
      }`}
    >
      {/* Background Falling Golden Petals Canvas */}
      <PetalsCanvas enabled={petalsEnabled} />

      {/* Realistic Wax Seal Splash Intro Overlay */}
      {!hasOpenedIntro && (
        <WaxSealIntro onOpen={handleOpenInvitation} lang={lang} />
      )}

      {/* Main Website Content */}
      <main className={`transition-opacity duration-700 ${hasOpenedIntro ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <HeroSection
          lang={lang}
          onScrollDown={() => scrollToSection('invitation')}
        />

        {/* Formal Invitation Section (with Quran recitation player & Ayah) */}
        <FormalInvitation
          lang={lang}
          isPlayingQuran={isPlayingQuran}
          onToggleQuran={handleToggleQuran}
          reciter={reciter}
          onChangeReciter={handleChangeReciter}
        />

        {/* Couple & Wedding Image Showcase */}
        <ImageShowcase lang={lang} />

        {/* Real-time Dynamic Countdown Timer */}
        <CountdownTimer lang={lang} />

        {/* Event Details & Schedule */}
        <EventDetails lang={lang} />

        {/* Venue & Location Map */}
        <VenueLocation lang={lang} />

        {/* RSVP Modern Submission Form */}
        <RSVPSection
          lang={lang}
          onOpenAdminDashboard={() => setIsAdminDashboardOpen(true)}
        />
      </main>

      {/* Floating Bottom Quick Controls Bar (with Quran Player & Verse Streamer) */}
      {hasOpenedIntro && (
        <FloatingControls
          isPlayingQuran={isPlayingQuran}
          onToggleQuran={handleToggleQuran}
          petalsEnabled={petalsEnabled}
          onTogglePetals={handleTogglePetals}
          lang={lang}
          onToggleLang={handleToggleLang}
          onScrollToRSVP={() => scrollToSection('rsvp')}
          onOpenAdminDashboard={() => setIsAdminDashboardOpen(true)}
        />
      )}

      {/* Couple & Organizer Guest Management Dashboard */}
      <AdminGuestDashboard
        isOpen={isAdminDashboardOpen}
        onClose={() => setIsAdminDashboardOpen(false)}
        lang={lang}
      />
    </div>
  );
}
