mport React, { useState, useEffect } from 'react';
import { Leaf, MapPin, Send, ChevronDown, Phone, Clock, Wine, HeartHandshake } from 'lucide-react';

const App = () => {
    const [timeLeft, setTimeLeft] = useState({ nap: 0, óra: 0, perc: 0, mp: 0 });
    const [formData, setFormData] = useState({
        guests: '1',
        kids0to3: '0',
        kids4to12: '0',
        dietary: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    // Visszaszámláló logika (Dátum: 2026. Szeptember 12. 16:00)
    useEffect(() => {
        const targetDate = new Date("2026-09-12T16:00:00").getTime();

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
        setSubmitted(true);
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="font-sans text-emerald-950 bg-[#F9F8F6] overflow-x-hidden selection:bg-emerald-200">
            {/* Betűtípusok és egyedi stílusok */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Montserrat:wght@200;300;400;500&display=swap');

        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Montserrat', sans-serif; }
        
        .bg-hero {
          background-image: url('https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&q=80');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        /* Egyedi minimalista input mezők */
        .minimal-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #D1D5DB;
          border-radius: 0;
          padding: 0.75rem 0;
          font-family: 'Montserrat', sans-serif;
          font-weight: 300;
          color: #022C22;
          transition: all 0.3s ease;
        }
        .minimal-input:focus {
          outline: none;
          border-bottom: 1px solid #064E3B; /* emerald-900 */
          box-shadow: 0 1px 0 0 #064E3B;
        }
      `}} />

            {/* Hero / Címlap szekció */}
            <header className="bg-hero min-h-screen flex flex-col items-center justify-center text-center p-6 relative">
                {/* Sötétítő réteg a képen a jobb olvashatóságért */}
                <div className="absolute inset-0 bg-emerald-950/40"></div>

                <div className="relative z-10 bg-[#F9F8F6]/95 backdrop-blur-md p-10 md:p-20 rounded-sm border border-[#F9F8F6]/50 max-w-2xl w-full mx-auto shadow-2xl shadow-black/20">
                    <Leaf className="w-8 h-8 mx-auto text-emerald-700 mb-6 opacity-80" strokeWidth={1} />

                    <p className="font-sans text-xs md:text-xs tracking-[0.4em] text-emerald-800 uppercase mb-8 font-light">
                        Összekötjük az életünket
                    </p>

                    <h1 className="font-serif text-6xl md:text-8xl text-emerald-900 mb-4 font-light leading-none">
                        Réka
                        <span className="block text-3xl md:text-5xl text-amber-600/80 my-4 italic font-light">&</span>
                        Zsolti
                    </h1>

                    <div className="w-16 h-[1px] bg-emerald-800/30 mx-auto my-10"></div>

                    <p className="font-sans font-light text-sm md:text-base text-emerald-900 mb-2 tracking-[0.2em] uppercase">
                        2026. Augusztus 30.
                    </p>
                    <p className="font-serif italic text-lg md:text-xl text-emerald-800/80">
                        Budapest
                    </p>
                </div>

                <button
                    onClick={() => scrollToSection('greeting')}
                    className="absolute bottom-10 z-10 animate-pulse flex flex-col items-center text-[#F9F8F6] hover:text-amber-200 transition-colors"
                >
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Tovább</span>
                    <ChevronDown className="w-6 h-6" strokeWidth={1.5} />
                </button>
            </header>

            {/* Köszöntő */}
            <section id="greeting" className="py-32 px-6 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-10 font-light">Kedves Vendégünk!</h2>
                <div className="font-sans text-base md:text-lg text-emerald-900/80 leading-loose font-light space-y-6">
                    <p>
                        Sok szeretettel meghívunk a templomi szertartásra és az azt követő vacsorára, hogy együtt ünnepeljük meg ezt a különleges napot.
                    </p>
                    <p className="italic font-serif text-2xl text-emerald-800">
                        Mi már nagyon várjuk!
                    </p>
                    <div className="w-12 h-[1px] bg-emerald-200 mx-auto mt-12 mb-8"></div>
                    <p className="text-sm tracking-wide text-emerald-700/60 uppercase">
                        Kérjük a meghívó utolsó oldalán jelezzetek vissza minél előbb!
                    </p>
                </div>
            </section>

            {/* Program */}
            <section className="bg-emerald-900 py-32 px-6 text-[#F9F8F6]">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-sm tracking-[0.4em] uppercase text-emerald-300 font-light mb-4">A Nagy Nap</h2>
                        <h3 className="text-5xl md:text-6xl font-serif font-light">Programja</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-emerald-800/50">
                        {/* Templomi szertartás */}
                        <div className="p-12 md:p-16 text-center md:border-r border-emerald-800/50 border-b md:border-b-0 hover:bg-emerald-800/20 transition-colors">
                            <HeartHandshake className="w-10 h-10 mx-auto text-amber-500/80 mb-8" strokeWidth={1} />
                            <div className="font-serif text-3xl mb-2">16:00</div>
                            <h3 className="text-sm font-sans tracking-[0.2em] uppercase text-emerald-300 mb-6">Templomi szertartás</h3>
                            <p className="font-light text-emerald-100/70 leading-relaxed font-sans text-sm">
                                Egyházi fogadalmunkat a szentendrei Péter-Pál templomban tesszük meg szűk családi és baráti körben.
                            </p>
                        </div>

                        {/* Vacsora és buli */}
                        <div className="p-12 md:p-16 text-center hover:bg-emerald-800/20 transition-colors">
                            <Wine className="w-10 h-10 mx-auto text-amber-500/80 mb-8" strokeWidth={1} />
                            <div className="font-serif text-3xl mb-2">18:00</div>
                            <h3 className="text-sm font-sans tracking-[0.2em] uppercase text-emerald-300 mb-6">Vacsora és Buli</h3>
                            <p className="font-light text-emerald-100/70 leading-relaxed font-sans text-sm">
                                A vacsorával kezdődő buli a budapesti Columbus hajón kifulladásig fog tartani! Készülj a táncra!
                            </p>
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="flex flex-col items-center text-center p-10 bg-white shadow-sm border border-emerald-50 relative group">
                            <div className="absolute top-0 w-8 h-[1px] bg-amber-500/50 -translate-y-px transition-all duration-500 group-hover:w-full"></div>

                            <MapPin className="w-8 h-8 text-emerald-800 mb-6" strokeWidth={1} />
                            <h3 className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-900 mb-4 font-medium">Péter Pál templom</h3>
                            <p className="text-emerald-900/70 font-light mb-10 h-12 leading-relaxed">
                                2000 Szentendre,<br />
                                Kucsera Ferenc utca 2.
                            </p>
                            <a
                                href="https://maps.google.com/?q=2000 Szentendre, Kucsera Ferenc utca 2."
                                target="_blank"
                                rel="noreferrer"
                                className="mt-auto pb-1 border-b border-emerald-800 text-emerald-900 font-sans text-xs uppercase tracking-[0.1em] hover:text-amber-600 hover:border-amber-600 transition-colors"
                            >
                                Útvonaltervezés
                            </a>
                        </div>

                        <div className="flex flex-col items-center text-center p-10 bg-white shadow-sm border border-emerald-50 relative group">
                            <div className="absolute top-0 w-8 h-[1px] bg-amber-500/50 -translate-y-px transition-all duration-500 group-hover:w-full"></div>

                            <MapPin className="w-8 h-8 text-emerald-800 mb-6" strokeWidth={1} />
                            <h3 className="font-sans text-sm tracking-[0.2em] uppercase text-emerald-900 mb-4 font-medium">Columbus étterem</h3>
                            <p className="text-emerald-900/70 font-light mb-10 h-12 leading-relaxed">
                                1051 Budapest,<br />
                                Vigadó tér 4. kikötő
                            </p>
                            <a
                                href="http://maps.google.com/?q=Columbus Kávézó és Étterem Budapest Vigadó St 4 1051 Hungary"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-auto pb-1 border-b border-emerald-800 text-emerald-900 font-sans text-xs uppercase tracking-[0.1em] hover:text-amber-600 hover:border-amber-600 transition-colors"
                            >
                                Útvonaltervezés
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visszaszámláló */}
            <section className="py-24 px-6 bg-emerald-50 text-emerald-900 border-y border-emerald-100">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-serif italic mb-12 text-emerald-800/80">Már csak...</h2>

                    <div className="flex justify-center gap-6 md:gap-12 mb-12">
                        {[
                            { label: 'Nap', value: timeLeft.nap },
                            { label: 'Óra', value: timeLeft.óra },
                            { label: 'Perc', value: timeLeft.perc },
                            { label: 'Mp', value: timeLeft.mp }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <span className="font-serif text-4xl md:text-6xl font-light mb-2 text-emerald-900">{item.value}</span>
                                <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-emerald-700/60">{item.label}</span>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-emerald-800 font-light">Van hátra a nagy napig.</h2>
                </div>
            </section>

            {/* Visszajelzés (RSVP) */}
            <section className="py-32 px-6 bg-[#F9F8F6]">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-6 font-light">Visszajelzés (RSVP)</h2>
                        <p className="font-light text-emerald-900/70 leading-relaxed max-w-xl mx-auto text-sm md:text-base">
                            Kérjük, hogy az alábbi adatok megadásával jelezd a vacsorán való részvételi szándékod!
                            <br /><br />
                            <span className="font-medium text-emerald-900">Arra kérünk, akkor is jelezz vissza, ha bármilyen okból nem tudsz eljönni.</span>
                        </p>
                    </div>

                    {!submitted ? (
                        <div className="bg-white p-10 md:p-16 border border-emerald-100 shadow-sm relative">
                            {/* Sarokdíszek */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-emerald-800 m-4"></div>
                            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-emerald-800 m-4"></div>
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-emerald-800 m-4"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-emerald-800 m-4"></div>

                            <form onSubmit={handleRSVP} className="space-y-10 relative z-10">

                                {/* Résztvevők száma */}
                                <div className="space-y-2">
                                    <label className="block text-emerald-900 text-sm font-medium tracking-wide">Hány fő részvételére számítsunk?</label>
                                    <select
                                        name="guests"
                                        value={formData.guests}
                                        onChange={handleInputChange}
                                        className="minimal-input"
                                    >
                                        <option value="0">Sajnos nem tudok eljönni (0 fő)</option>
                                        <option value="1">1 fő</option>
                                        <option value="2">2 fő</option>
                                        <option value="3">3 fő</option>
                                        <option value="4">4 fő</option>
                                        <option value="5">5 fő</option>
                                    </select>
                                </div>

                                {/* Gyerekek */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-2">
                                        <label className="block text-emerald-900 text-xs font-medium tracking-wide uppercase">Ebből gyermek 0-3 év</label>
                                        <select
                                            name="kids0to3"
                                            value={formData.kids0to3}
                                            onChange={handleInputChange}
                                            className="minimal-input"
                                        >
                                            {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-emerald-900 text-xs font-medium tracking-wide uppercase">Ebből gyermek 4-12 év</label>
                                        <select
                                            name="kids4to12"
                                            value={formData.kids4to12}
                                            onChange={handleInputChange}
                                            className="minimal-input"
                                        >
                                            {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                                        </select>
                                    </div>
                                </div>

                                {/* Allergia / Diéta */}
                                <div className="space-y-2 mt-4">
                                    <label className="block text-emerald-900 text-sm font-medium tracking-wide">Ételallergia, speciális étrend (opcionális)</label>
                                    <textarea
                                        name="dietary"
                                        value={formData.dietary}
                                        onChange={handleInputChange}
                                        rows="2"
                                        className="minimal-input resize-none"
                                        placeholder="Pl.: Laktózérzékenység, vegetáriánus..."
                                    ></textarea>
                                </div>

                                {/* Üzenet */}
                                <div className="space-y-2">
                                    <label className="block text-emerald-900 text-sm font-medium tracking-wide">Üzenet a Párnak (opcionális)</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows="2"
                                        className="minimal-input resize-none"
                                        placeholder="Alig várjuk... :)"
                                    ></textarea>
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-emerald-900 text-[#F9F8F6] font-sans text-xs tracking-[0.2em] uppercase hover:bg-emerald-950 transition-colors border border-emerald-900 flex items-center justify-center gap-3"
                                    >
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
                            <p className="text-emerald-900/70 font-light font-sans">Várunk sok szeretettel a nagy napon!</p>
                        </div>
                    )}