import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Leaf, MapPin, Send, ChevronDown, Wine, HeartHandshake, BookOpen, Utensils, Music, Cake, Phone, BedDouble } from 'lucide-react';

const Invite = () => {
  const [searchParams] = useSearchParams();
  const queryName = searchParams.get('name');
  const targetName = queryName || 'Vendégünk';

  const [timeLeft, setTimeLeft] = useState({ nap: 0, óra: 0, perc: 0, mp: 0 });
  const [formData, setFormData] = useState({
    name: queryName || '',
    guests: '1',
    kids0to3: '0',
    kids4to12: '0',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Megnyitás regisztrálása, ha a queryName alapján találunk vendéget az adatbázisban
  useEffect(() => {
    document.title = "Meghívó";
    if (queryName) {
      const existingGuests = JSON.parse(localStorage.getItem('wedding_guests') || '[]');
      const guestIndex = existingGuests.findIndex(g => g.name === queryName);
      if (guestIndex !== -1 && !existingGuests[guestIndex].hasOpened) {
        existingGuests[guestIndex].hasOpened = true;
        existingGuests[guestIndex].openTime = new Date().toISOString();
        localStorage.setItem('wedding_guests', JSON.stringify(existingGuests));
      }
    }
  }, [queryName]);

  // Visszaszámláló logika
  useEffect(() => {
    const targetDate = new Date("2026-09-12T15:30:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          nap: Math.floor(difference / (1000 * 60 * 60 * 24)),
          óra: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          perc: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          mp: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRSVP = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return alert("Kérlek, add meg a neved!");

    const existingGuests = JSON.parse(localStorage.getItem('wedding_guests') || '[]');
    const guestIndex = existingGuests.findIndex(g => g.name === formData.name);

    if (guestIndex !== -1) {
      // Frissítés
      existingGuests[guestIndex] = {
        ...existingGuests[guestIndex],
        hasOpened: true, // Ha eddig nem tette volna meg valamiért
        rsvpStatus: formData.guests === '0' ? false : true,
        guestCount: parseInt(formData.guests),
        kids0to3: parseInt(formData.kids0to3),
        kids4to12: parseInt(formData.kids4to12),
        additionalNotes: formData.message,
        updatedAt: new Date().toISOString()
      };
    } else {
      // Újonnan érkezett RSVP (nincs a listában)
      const newGuest = {
        id: Date.now().toString(),
        name: formData.name,
        hasOpened: true,
        openTime: new Date().toISOString(),
        rsvpStatus: formData.guests === '0' ? false : true,
        guestCount: parseInt(formData.guests),
        kids0to3: parseInt(formData.kids0to3),
        kids4to12: parseInt(formData.kids4to12),
        additionalNotes: formData.message,
        updatedAt: new Date().toISOString()
      };
      existingGuests.push(newGuest);
    }

    localStorage.setItem('wedding_guests', JSON.stringify(existingGuests));
    setSubmitted(true);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const themeImgMap = {
    meghivo1: '/uj_meghivo_1.jpg',
    meghivo2: '/uj_meghivo_2.jpg',
    meghivo3: '/uj_meghivo_3.jpg',
    meghivo4: '/uj_meghivo_4.jpg',
    meghivo5: '/uj_meghivo_5.png',
    meghivo6: '/eukaliptusz5.jpg',
    meghivo7: '/szines_vadviragok.jpg',
    meghivo8: '/vadvirag_papir.png',
    meghivo9: '/vadvirag_kor.jpg',
  };
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('wedding_theme') || 'meghivo1');


  useEffect(() => {
    const onStorage = () => setCurrentTheme(localStorage.getItem('wedding_theme') || 'emerald');
    window.addEventListener('storage', onStorage);
    // Also poll for theme switcher changes (same-tab)
    const interval = setInterval(() => {
      const t = localStorage.getItem('wedding_theme') || 'meghivo1';
      setCurrentTheme(prev => prev !== t ? t : prev);
    }, 300);
    return () => { window.removeEventListener('storage', onStorage); clearInterval(interval); };
  }, []);
  const flowerSrc = themeImgMap[currentTheme];

  return (
    <div className="font-sans text-emerald-950 bg-white overflow-x-hidden selection:bg-emerald-200">
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@200;300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans  { font-family: 'Montserrat', sans-serif; }
        .font-numbers { 
            font-family: 'Playfair Display', serif; 
            font-variant-numeric: lining-nums; 
            letter-spacing: 0.05em;
        }



        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-text { animation: fadeSlideUp 1.2s ease both; }
        .hero-text-delay { animation: fadeSlideUp 1.2s ease 0.3s both; }
        .hero-text-delay2 { animation: fadeSlideUp 1.2s ease 0.55s both; }
        .hero-text-delay3 { animation: fadeSlideUp 1.2s ease 0.8s both; }
      `}} />





      {/* ═══════════════════ HERO ═══════════════════ */}
      <header className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-2 sm:p-6 bg-neutral-100/50 relative">

        {/* Physical Invitation Card Container - Sokkal nagyobb */}
        <div className={`relative w-full shadow-2xl rounded-sm flex flex-col items-center justify-center overflow-hidden transition-all duration-500 ${(currentTheme === 'meghivo8' || currentTheme === 'meghivo9') ? 'max-w-[90vw] aspect-[9/16] max-h-[85dvh]' : 'max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-4xl aspect-[3/4] lg:aspect-[4/5] max-h-[92dvh]'} bg-white`}>

          {/* Teljes hátteres, fix arányú sablonkép a kártya belsejében */}
          {flowerSrc && (
            <div
              className="absolute inset-0 z-0 pointer-events-none select-none transition-all duration-1000 opacity-95"
              style={{
                backgroundImage: `url(${flowerSrc})`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          )}

          {/* Text content */}
          <div
            className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center"
            style={(currentTheme === 'meghivo6' || currentTheme === 'meghivo7' || currentTheme === 'meghivo9') ? { padding: '22% 18%' } : currentTheme === 'meghivo8' ? { padding: '20% 15%' } : { padding: '2.5rem 2rem' }}
          >

            <p className="hero-text font-sans text-[8px] sm:text-[9px] tracking-[0.3em] text-emerald-800/80 uppercase mb-3 sm:mb-6 font-medium">
              Szeretettel meghívunk esküvőnkre!
            </p>

            <h1 className={`hero-text-delay font-serif text-emerald-950 leading-none font-light ${(currentTheme === 'meghivo6' || currentTheme === 'meghivo7' || currentTheme === 'meghivo8' || currentTheme === 'meghivo9') ? 'text-[2.6rem] sm:text-7xl lg:text-8xl' : 'text-[4rem] sm:text-7xl lg:text-8xl'}`}>
              Réka
            </h1>

            <span className="hero-text-delay font-serif italic text-xl sm:text-2xl text-amber-600/70 my-1 sm:my-3 font-light">&amp;</span>

            <h1 className={`hero-text-delay font-serif text-emerald-950 leading-none font-light mb-4 sm:mb-12 ${(currentTheme === 'meghivo6' || currentTheme === 'meghivo7' || currentTheme === 'meghivo8' || currentTheme === 'meghivo9') ? 'text-[2.6rem] sm:text-7xl lg:text-8xl' : 'text-[4rem] sm:text-7xl lg:text-8xl'}`}>
              Tibi
            </h1>

            <div className="hero-text-delay2 flex items-center justify-center gap-2 sm:gap-5 w-full">
              <div className="flex-1 h-[1px] bg-amber-500/30"></div>
              <p className="font-sans text-[9px] sm:text-[13px] tracking-[0.12em] sm:tracking-[0.25em] uppercase text-emerald-800/90 font-medium whitespace-nowrap">
                2026. Szeptember 12.
              </p>
              <div className="flex-1 h-[1px] bg-amber-500/30"></div>
            </div>

          </div>
        </div>

        <button
          onClick={() => scrollToSection('greeting')}
          className="mt-8 z-10 animate-bounce flex flex-col items-center text-emerald-700/60 hover:text-emerald-900 transition-colors cursor-pointer"
        >
          <span className="font-sans text-[9px] tracking-[0.3em] uppercase mb-2 font-medium">Tovább</span>
          <ChevronDown className="w-5 h-5" strokeWidth={1.5} />
        </button>

      </header>


      {/* Köszöntő */}
      <section id="greeting" className="relative z-10 py-32 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-10 font-light">
          Kedves {targetName}!
        </h2>
        <div className="font-sans text-base md:text-lg text-emerald-900/80 leading-loose font-light space-y-6">
          <p>
            Boldogok lennénk, ha jelen lennétek, amikor kimondjuk azt a bizonyos IGEN-t, ezért szeretettel várunk az esküvőnkön, amit vacsorával és hajnalig tartó ünnepléssel teszünk felejthetetlenné.
          </p>
          <p className="italic font-serif text-2xl text-emerald-800">Mi már nagyon várjuk!</p>
          <div className="w-12 h-[1px] bg-emerald-200 mx-auto mt-12 mb-8"></div>
        </div>
      </section>

      {/* Program */}
      <section className="relative z-10 bg-emerald-950/95 py-32 px-6 text-[#F9F8F6] backdrop-blur-sm border-y border-emerald-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm tracking-[0.4em] uppercase text-emerald-300 font-light mb-4">A Nagy Nap</h2>
            <h3 className="text-5xl md:text-6xl font-serif font-light">Programja</h3>
          </div>

          <div className="relative py-12 md:py-20 mt-10">
            {/* The Timeline Line: Vertical on mobile, Horizontal on desktop */}
            <div className="absolute left-[31px] md:left-[5%] md:right-[5%] top-0 bottom-0 w-[1px] md:w-auto md:h-[1px] md:top-[112px] bg-emerald-800"></div>

            <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 relative z-10 w-full">
              {[
                { time: '15:30', title: 'Szertartás', desc: 'A topolyai Sarlós Boldogasszony templomban.', icon: <HeartHandshake className="w-4 h-4 md:w-5 md:h-5" /> },
                { time: '16:30', title: 'Polgári', desc: 'A topolyai múzeumban.', icon: <BookOpen className="w-4 h-4 md:w-5 md:h-5" /> },
                { time: '18:00', title: 'Vendégvárás', desc: 'A Kátai tanyán, gyülekező.', icon: <Wine className="w-4 h-4 md:w-5 md:h-5" /> },
                { time: '19:30', title: 'Vacsora', desc: 'Ünnepi vacsora és mulatság.', icon: <Utensils className="w-4 h-4 md:w-5 md:h-5" /> },
                { time: '23:00', title: 'Torta', desc: 'Az esküvői torta felvágása.', icon: <Cake className="w-4 h-4 md:w-5 md:h-5" /> },
                { time: '00:00', title: 'Menyasszonytánc', desc: 'Tánc hajnalig!', icon: <Music className="w-4 h-4 md:w-5 md:h-5" /> },
              ].map((item, idx) => (
                <div key={idx} className="flex md:flex-col items-start md:items-center flex-1 group">
                  
                  {/* Ikon Buborék */}
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-700/50 flex items-center justify-center shrink-0 z-10 text-amber-500/90 shadow-[0_0_20px_rgba(2,44,34,1)] mb-0 md:mb-8 transition-all duration-500 group-hover:scale-110 group-hover:border-amber-500/50 relative">
                    <div className="absolute inset-2 rounded-full border border-emerald-800/30 transition-colors group-hover:border-amber-500/30"></div>
                    {item.icon}
                  </div>

                  {/* Szöveg */}
                  <div className="ml-6 md:ml-0 pt-2 md:pt-0 md:text-center w-full px-2 lg:px-4">
                    <div className="font-numbers text-3xl mb-2 text-[#F9F8F6] font-light transition-colors group-hover:text-amber-100">{item.time}</div>
                    <h3 className="text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase text-emerald-400 mb-2 sm:mb-3 font-medium transition-colors group-hover:text-amber-500">{item.title}</h3>
                    <p className="font-light text-emerald-100/60 font-sans text-xs leading-relaxed max-w-[150px] md:mx-auto">{item.desc}</p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Helyszínek */}
      <section className="py-32 px-6 bg-[#F9F8F6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 font-light mb-6">Helyszínek</h2>
            <div className="w-12 h-[1px] bg-emerald-800/30 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-8 bg-white shadow-sm border border-emerald-50 relative group">
              <div className="absolute top-0 w-8 h-[1px] bg-amber-500/50 -translate-y-px transition-all duration-500 group-hover:w-full"></div>
              <MapPin className="w-6 h-6 text-emerald-800 mb-6" strokeWidth={1} />
              <h3 className="font-sans text-[10px] tracking-[0.2em] uppercase text-emerald-900 mb-4 font-medium h-8">Sarlós Boldogasszony templom</h3>
              <p className="text-emerald-900/70 font-light mb-8 text-sm">Topolya</p>
              <a href="https://maps.google.com/?q=Topolya Sarlós Boldogasszony templom" target="_blank" rel="noreferrer" className="mt-auto pb-1 border-b border-emerald-800 text-emerald-900 font-sans text-[10px] uppercase tracking-[0.1em] hover:text-amber-600 transition-colors">Útvonaltervezés</a>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white shadow-sm border border-emerald-50 relative group">
              <div className="absolute top-0 w-8 h-[1px] bg-amber-500/50 -translate-y-px transition-all duration-500 group-hover:w-full"></div>
              <MapPin className="w-6 h-6 text-emerald-800 mb-6" strokeWidth={1} />
              <h3 className="font-sans text-[10px] tracking-[0.2em] uppercase text-emerald-900 mb-4 font-medium h-8">Topolyai Múzeum</h3>
              <p className="text-emerald-900/70 font-light mb-8 text-sm">Topolya</p>
              <a href="https://maps.google.com/?q=Topolya Múzeum" target="_blank" rel="noreferrer" className="mt-auto pb-1 border-b border-emerald-800 text-emerald-900 font-sans text-[10px] uppercase tracking-[0.1em] hover:text-amber-600 transition-colors">Útvonaltervezés</a>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white shadow-sm border border-emerald-50 relative group">
              <div className="absolute top-0 w-8 h-[1px] bg-amber-500/50 -translate-y-px transition-all duration-500 group-hover:w-full"></div>
              <MapPin className="w-6 h-6 text-emerald-800 mb-6" strokeWidth={1} />
              <h3 className="font-sans text-[10px] tracking-[0.2em] uppercase text-emerald-900 mb-4 font-medium h-8">Kátai Tanya</h3>
              <p className="text-emerald-900/70 font-light mb-8 text-sm">Mali Iđoš (Kishegyes)</p>
              <a href="https://maps.google.com/?q=Kátai tanya Kishegyes" target="_blank" rel="noreferrer" className="mt-auto pb-1 border-b border-emerald-800 text-emerald-900 font-sans text-[10px] uppercase tracking-[0.1em] hover:text-amber-600 transition-colors">Útvonaltervezés</a>
            </div>
          </div>
        </div>
      </section>

      {/* Visszajelzés (RSVP) */}
      <section className="py-32 px-6 bg-[#F9F8F6]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-6 font-light">Visszajelzés</h2>
            {formData.guests !== '0' ? (
              <p className="font-light text-emerald-900/70 leading-relaxed max-w-xl mx-auto text-sm md:text-base animate-in fade-in duration-300">
                Jogosítványotok megóvása érdekében a tanyán szobák is foglalhatók. Ezek önköltségesek, a foglalásban viszont szívesen segítünk. Kérjük, hogy szállásigényeteket és részvételeteket  <strong className="text-emerald-950 font-medium">augusztus 1-ig jelezzétek nekünk!</strong>
                
                <span className="flex flex-col items-center justify-center gap-1 my-8 mx-auto w-fit px-8 py-4 rounded-xl border border-emerald-100 bg-white shadow-[0_4px_20px_-4px_rgba(2,44,34,0.05)]">
                  <BedDouble className="w-8 h-8 text-amber-500/80 mb-1" strokeWidth={1.5} />
                  <span className="font-medium text-emerald-950 text-sm tracking-wider">Szállás a tanyán</span>
                  <span className="font-bold text-amber-600/90 text-xl font-numbers">15 € <span className="font-sans font-medium text-xs text-emerald-800/60 uppercase tracking-widest">/ fő</span></span>
                </span>
                
                <span className="font-medium text-emerald-900 block mt-2">Arra kérünk, akkor is jelezz vissza, ha bármilyen okból nem tudsz eljönni.</span>
              </p>
            ) : (
              <p className="font-light text-emerald-900/70 leading-relaxed max-w-xl mx-auto text-sm md:text-base animate-in fade-in duration-300">
                Sajnáljuk, hogy nem tudtok velünk lenni ezen a napon. Kérjük, erősítsd meg a visszajelzést a küldés gombbal!
              </p>
            )}
          </div>

          {!submitted ? (
            <div className="bg-white p-10 md:p-16 border border-emerald-100 shadow-sm relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-emerald-800 m-4"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-emerald-800 m-4"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-emerald-800 m-4"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-emerald-800 m-4"></div>

              <form onSubmit={handleRSVP} className="space-y-10 relative z-10">
                <div className="space-y-2">
                  <label className="block text-emerald-900 text-sm font-medium tracking-wide">Neved / Család neve</label>
                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-emerald-900/30 text-emerald-950 font-sans font-light text-base px-4 py-3 rounded-sm focus:outline-none focus:bg-emerald-50/50 focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-all placeholder:text-emerald-900/40 hover:border-emerald-900/50"
                    placeholder="Minta János és családja"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-emerald-900 text-sm font-medium tracking-wide">Hány fő részvételére számítsunk?</label>
                  <select name="guests" value={formData.guests} onChange={handleInputChange} className="w-full bg-transparent border border-emerald-900/30 text-emerald-950 font-sans font-light text-base px-4 py-3 rounded-sm focus:outline-none focus:bg-emerald-50/50 focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-all hover:border-emerald-900/50">
                    <option value="0">Sajnos nem tudok eljönni (0 fő)</option>
                    <option value="1">1 fő</option>
                    <option value="2">2 fő</option>
                    <option value="3">3 fő</option>
                    <option value="4">4 fő</option>
                    <option value="5">5 fő</option>
                    <option value="6">6 fő</option>
                  </select>
                </div>

                {formData.guests !== '0' && (
                  <>
                    <div className="space-y-2 animate-in slide-in-from-top-4 fade-in duration-300">
                      <label className="block text-emerald-900 text-xs font-medium tracking-wide uppercase">Ebből gyermek 0-2 év</label>
                      <select name="kids0to3" value={formData.kids0to3} onChange={handleInputChange} className="w-full bg-transparent border border-emerald-900/30 text-emerald-950 font-sans font-light text-base px-4 py-3 rounded-sm focus:outline-none focus:bg-emerald-50/50 focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-all hover:border-emerald-900/50">
                        {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <label className="block text-emerald-900 text-sm font-medium tracking-wide">
                    {formData.guests !== '0' ? "Üzenet a Párnak" : "Üzenet a Párnak (jókívánságok)"}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full bg-transparent border border-emerald-900/30 text-emerald-950 font-sans font-light text-base px-4 py-3 rounded-sm focus:outline-none focus:bg-emerald-50/50 focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-all resize-none placeholder:text-emerald-900/40 hover:border-emerald-900/50"
                    placeholder={formData.guests !== '0' ? "Egyéb megjegyzés, üzenet a párnak..." : "Sok boldogságot kívánunk!"}
                  ></textarea>
                </div>

                <div className="pt-6">
                  <button type="submit" className="w-full py-4 bg-emerald-900 text-[#F9F8F6] font-sans text-xs tracking-[0.2em] uppercase hover:bg-emerald-950 transition-colors border border-emerald-900 flex items-center justify-center gap-3">
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                    Válasz elküldése
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-white p-16 text-center border border-emerald-100 shadow-sm animate-in fade-in duration-700">
              <Leaf className="w-12 h-12 mx-auto text-amber-500/80 mb-6" strokeWidth={1} />
              <h3 className="text-3xl font-serif text-emerald-900 mb-4 font-light">Köszönjük a visszajelzést!</h3>
              <p className="text-emerald-900/70 font-light font-sans">
                {formData.guests !== '0'
                  ? "Várunk sok szeretettel a nagy napon!"
                  : "Sajnáljuk, hogy nem tudsz velünk lenni. Gondolunk rád a nagy napon!"}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Visszaszámláló */}
      <section className="py-24 px-6 bg-emerald-50 text-emerald-900 border-y border-emerald-100 mb-20 sm:mb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif italic mb-12 text-emerald-800/80">Már csak...</h2>
          <div className="flex justify-center gap-6 md:gap-12 mb-12">
            {[{ label: 'Nap', value: timeLeft.nap }, { label: 'Óra', value: timeLeft.óra }, { label: 'Perc', value: timeLeft.perc }, { label: 'Mp', value: timeLeft.mp }].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="font-numbers text-4xl md:text-5xl lg:text-6xl font-light mb-2 text-emerald-900">{item.value}</span>
                <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-emerald-700/60">{item.label}</span>
              </div>
            ))}
          </div>
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-emerald-800 font-light">Van hátra a nagy napig.</h2>
        </div>
      </section>

      {/* Elérhetőségek */}
      <section className="py-20 px-6 bg-emerald-950 text-[#F9F8F6] text-center border-t border-emerald-900">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl font-serif font-light mb-10 text-emerald-200">Elérhetőségeink</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-10">
            <div className="flex items-center gap-4 hover:text-emerald-300 transition-colors cursor-pointer" onClick={() => window.location.href = "tel:0628380425"}>
              <div className="w-12 h-12 rounded-full border border-emerald-800 flex items-center justify-center">
                <Phone className="w-5 h-5 text-amber-500/80" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-500 mb-1">Réka</p>
                <p className="font-sans font-light tracking-widest">062-83-80-425</p>
              </div>
            </div>

            <div className="hidden sm:block w-[1px] h-12 bg-emerald-800"></div>

            <div className="flex items-center gap-4 hover:text-emerald-300 transition-colors cursor-pointer" onClick={() => window.location.href = "tel:0695060537"}>
              <div className="w-12 h-12 rounded-full border border-emerald-800 flex items-center justify-center">
                <Phone className="w-5 h-5 text-amber-500/80" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-500 mb-1">Tibi</p>
                <p className="font-sans font-light tracking-widest">069-50-60-537</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Invite;
