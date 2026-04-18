import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Palette, Check } from 'lucide-react';
import Invite from './pages/Invite';
import Login from './pages/Login';
import Admin from './pages/Admin';

const themes = [
  { id: 'meghivo1', name: 'Botanikusz Keret', color: 'bg-emerald-600' },
  { id: 'meghivo2', name: 'Rózsaszín Virágfolyondár', color: 'bg-pink-400' },
  { id: 'meghivo3', name: 'Arany & Zöld Levelek', color: 'bg-emerald-800' },
  { id: 'meghivo4', name: 'Vadvirágos Pasztell', color: 'bg-rose-300' },
  { id: 'meghivo5', name: 'Luxus Eukaliptusz', color: 'bg-stone-300' },
  { id: 'meghivo6', name: 'Prémium Eukaliptusz (ÚJ)', color: 'bg-[#5c7c67]' },
  { id: 'meghivo7', name: 'Színes Vadvirágok', color: 'bg-orange-400' },
  { id: 'meghivo8', name: 'Vadvirágos Papír', color: 'bg-indigo-300' },
  { id: 'meghivo9', name: 'Vadvirágos Kör', color: 'bg-pink-300' }
];

const ThemeSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('wedding_theme') || 'emerald');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('wedding_theme', currentTheme);
  }, [currentTheme]);

  return (
    <div className="fixed top-6 right-6 z-[9999]">
      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-emerald-100 flex items-center justify-center text-emerald-950 hover:text-emerald-700 transition-all hover:scale-110"
          title="Téma módosítása"
        >
          <Palette size={20} strokeWidth={1.5} />
        </button>
        
        {isOpen && (
           <div className="absolute top-16 right-0 bg-white/95 backdrop-blur-xl p-3 rounded-2xl shadow-xl shadow-emerald-900/10 border border-emerald-50 animate-in slide-in-from-top-4 fade-in duration-200 min-w-[220px]">
             <h4 className="text-[10px] uppercase tracking-widest text-emerald-900/40 font-bold mb-3 px-2">Kinézet választása</h4>
             <div className="flex flex-col gap-1.5">
               {themes.map(t => (
                 <button 
                  key={t.id} 
                  onClick={() => { setCurrentTheme(t.id); setIsOpen(false); }}
                  className={`flex items-center justify-between w-full p-2.5 rounded-xl transition-all ${currentTheme === t.id ? 'bg-emerald-50 ring-1 ring-emerald-100' : 'hover:bg-neutral-50'}`}
                 >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full ${t.color} shadow-sm border border-black/5`}></div>
                      <span className={`text-sm font-medium ${currentTheme === t.id ? 'text-emerald-900' : 'text-neutral-600'}`}>{t.name}</span>
                    </div>
                    {currentTheme === t.id && <Check size={16} className="text-emerald-600" />}
                 </button>
               ))}
             </div>
           </div>
        )}
      </div>
    </div>
  );
};

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#F9F8F6]">
       <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-100/50 mix-blend-multiply blur-[100px] animate-blob"></div>
       <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-amber-100/50 mix-blend-multiply blur-[100px] animate-blob animation-delay-2000"></div>
       <div className="absolute bottom-[-20%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-emerald-50/60 mix-blend-multiply blur-[120px] animate-blob animation-delay-4000"></div>
    </div>
  );
};

const App = () => {
  return (
    <>
      <AnimatedBackground />
      <ThemeSwitcher />
      <div className="relative z-0">
        <Routes>
          <Route path="/" element={<Invite />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
