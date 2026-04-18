import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, Label } from 'recharts';
import { Users, MailOpen, CheckCircle, XCircle, Utensils, Download, LogOut, Trash2, Eye, Plus, ChevronRight, RefreshCw, MessageSquare, Link2 as Link } from 'lucide-react';

const Admin = () => {
  const navigate = useNavigate();
  const [guests, setGuests] = useState([]);
  const [newGuestName, setNewGuestName] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadGuests = () => {
    setIsRefreshing(true);
    const storedGuests = JSON.parse(localStorage.getItem('wedding_guests') || '[]');
    setGuests(storedGuests);
    setTimeout(() => setIsRefreshing(false), 500); // Visual feedback
  };

  useEffect(() => {
    document.title = "Admin Dashboard";
    // Ellenőrizni, hogy be van-e jelentkezve
    if (localStorage.getItem('isAdmin') !== 'true') {
      navigate('/login');
      return;
    }
    loadGuests();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const handleAddGuest = (e) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;

    const newGuest = {
      id: Date.now().toString(),
      name: newGuestName.trim(),
      hasOpened: false,
      openTime: null,
      rsvpStatus: null,
      guestCount: 0,
      kids0to3: 0,
      kids4to12: 0,
      additionalNotes: '',
      updatedAt: new Date().toISOString()
    };
    
    const updatedGuests = [...guests, newGuest];
    localStorage.setItem('wedding_guests', JSON.stringify(updatedGuests));
    setGuests(updatedGuests);
    setNewGuestName('');
  };

  const handleDeleteGuest = (id) => {
    if (!confirm('Biztosan törölni szeretnéd ezt a vendéget?')) return;
    const updatedGuests = guests.filter(g => g.id !== id);
    localStorage.setItem('wedding_guests', JSON.stringify(updatedGuests));
    setGuests(updatedGuests);
  };

  const stats = {
    total: guests.length,
    attending: guests.filter(g => g.rsvpStatus === true).length,
    declined: guests.filter(g => g.rsvpStatus === false).length,
    totalHeads: guests.reduce((sum, g) => sum + (g.guestCount || 0), 0),
    kids0to3: guests.reduce((sum, g) => sum + (g.kids0to3 || 0), 0),
    messages: guests.filter(g => g.additionalNotes && g.additionalNotes.trim() !== '').length
  };
  const payingSeats = Math.max(0, stats.totalHeads - stats.kids0to3);

  const statusData = [
    { name: 'Elfogadott', value: stats.attending, color: 'var(--color-emerald-600, #059669)' }, 
    { name: 'Nem jön', value: stats.declined, color: 'var(--color-red-600, #DC2626)' }, 
    { name: 'Megnyitotta', value: guests.filter(g => g.rsvpStatus === null && g.hasOpened).length, color: 'var(--color-amber-600, #D97706)' }, 
    { name: 'Elküldve', value: guests.filter(g => g.rsvpStatus === null && !g.hasOpened).length, color: 'var(--color-gray-400, #9CA3AF)' }
  ].filter(item => item.value > 0);

  if (statusData.length === 0) {
    statusData.push({ name: 'Nincs kiküldött meghívó', value: 1, color: '#D1D5DB' });
  }

  const allMessages = guests.filter(g => g.additionalNotes && g.additionalNotes.trim() !== '');

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url);
    alert('Link másolva!');
  };

  const exportToCSV = () => {
    const headers = ['Név', 'Részt vesz', 'Felnőtt', 'Gyerek (0-2 év)', 'Megjegyzés', 'Kitöltés ideje'];
    const rows = guests.map(g => [
      `"${g.name}"`,
      g.rsvpStatus === true ? 'Igen' : (g.rsvpStatus === false ? 'Nem' : 'Nincs válasz'),
      Math.max(0, (g.guestCount || 0) - (g.kids0to3 || 0)),
      g.kids0to3 || 0,
      `"${g.additionalNotes || ''}"`,
      new Date(g.updatedAt).toLocaleString('hu-HU')
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + headers.join(',') + '\n' 
      + rows.map(e => e.join(',')).join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "reka_tibi_visszajelzesek.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Aktivitás log generálása (megnyitás és visszajelzés alapján)
  const activityLog = guests
    .filter(g => g.hasOpened || g.rsvpStatus !== null)
    .sort((a, b) => new Date(b.updatedAt || b.openTime || 0) - new Date(a.updatedAt || a.openTime || 0))
    .slice(0, 10);

  // Card hover animációs CSS osztályok
  const hoverCardClass = "bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-900/5 group";
  const hoverModuleClass = "bg-white p-4 sm:p-6 md:p-8 rounded-2xl border border-emerald-100 shadow-sm transition-all duration-500 hover:shadow-lg hover:shadow-emerald-900/5 hover:-translate-y-1 min-w-0 w-full";

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-emerald-950 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-emerald-100 shadow-sm sticky top-0 z-10 transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-xl font-serif text-emerald-900 font-semibold">Réka & Tibi</h1>
            <span className="text-xs uppercase tracking-widest text-emerald-700/60">Admin Dashboard</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-emerald-900/60 hover:text-emerald-900 transition-colors"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Kijelentkezés</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        
        {/* Új meghívott hozzáadása */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-emerald-100 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 justify-between transition-all duration-300 hover:shadow-md min-w-0">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-emerald-900/60 font-medium mb-1">Új meghívott hozzáadása</h2>
            <p className="text-xs text-emerald-900/40">Írd be a nevet, hogy generálj neki egy személyes linket.</p>
          </div>
          <form onSubmit={handleAddGuest} className="flex flex-col sm:flex-row w-full md:w-auto gap-2 sm:gap-3">
            <input 
              type="text" 
              value={newGuestName}
              onChange={(e) => setNewGuestName(e.target.value)}
              placeholder="Vendég vagy család neve..." 
              className="w-full bg-neutral-50 border border-emerald-100 rounded-xl py-3 sm:py-2 px-4 focus:outline-none focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-all text-sm sm:w-64"
            />
            <button type="submit" className="bg-emerald-900 hover:bg-emerald-800 text-white w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <Plus size={16} />
              Hozzáadás
            </button>
          </form>
        </div>

        {/* Statisztika Hőtérkép Modul */}
        <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-px w-full transition-all duration-300 hover:shadow-md">
          <div className="bg-white p-4 sm:p-6 md:py-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-emerald-50/30 group rounded-tl-2xl md:rounded-bl-2xl">
            <Users className="w-8 h-8 text-emerald-700 mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
            <div className="text-3xl font-light text-emerald-950 mb-1">{stats.total}</div>
            <div className="text-xs uppercase tracking-wider text-emerald-900/60 font-medium">Összes Meghívott</div>
            <div className="text-[10px] text-emerald-900/40 mt-1">Akik kaptak linket</div>
          </div>
          
          <div className="bg-white p-4 sm:p-6 md:py-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-emerald-50/30 group rounded-tr-2xl md:rounded-tr-none relative">
            <CheckCircle className="w-8 h-8 text-emerald-600 mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
            <div className="text-3xl font-light text-emerald-950 mb-1">{stats.attending}</div>
            <div className="text-xs uppercase tracking-wider text-emerald-900/60 font-medium">Részt vesz</div>
            <div className="text-[10px] text-emerald-900/40 mt-1">{stats.totalHeads} fő összesen</div>
            {/* Részt vesz tooltip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 p-4 bg-emerald-950 text-emerald-50 text-xs leading-relaxed font-light rounded-2xl shadow-2xl shadow-emerald-950/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100] cursor-default flex flex-col">
              <span className="block font-medium text-emerald-400 mb-3 border-b border-emerald-800/50 pb-2 uppercase tracking-widest text-[10px] text-left">Részt vesznek</span>
              {guests.filter(g => g.rsvpStatus === true).length > 0 ? (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto text-left">
                  {guests.filter(g => g.rsvpStatus === true).map((g, idx) => (
                    <li key={idx} className="border-b border-emerald-800/40 pb-1.5 last:border-0 last:pb-0">
                      <span className="font-semibold text-emerald-200 block">{g.name}</span>
                      <span className="text-emerald-100/60 text-[10px]">{g.guestCount || 0} fő{g.kids0to3 > 0 ? `, ${g.kids0to3} gyerek` : ''}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-emerald-100/40 py-2 block italic text-center text-[10px]">Még senki sem jelezte résszvételét.</span>
              )}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-emerald-950"></div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 md:py-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-emerald-50/30 group rounded-bl-2xl md:rounded-bl-none relative">
            <XCircle className="w-8 h-8 text-red-600 mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
            <div className="text-3xl font-light text-emerald-950 mb-1">{stats.declined}</div>
            <div className="text-xs uppercase tracking-wider text-emerald-900/60 font-medium">Nem jön</div>
            <div className="text-[10px] text-emerald-900/40 mt-1">Sajnáljuk</div>
            {/* Nem jön tooltip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 p-4 bg-red-950 text-red-50 text-xs leading-relaxed font-light rounded-2xl shadow-2xl shadow-red-950/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100] cursor-default flex flex-col">
              <span className="block font-medium text-red-400 mb-3 border-b border-red-800/50 pb-2 uppercase tracking-widest text-[10px] text-left">Nem tudnak eljönni</span>
              {guests.filter(g => g.rsvpStatus === false).length > 0 ? (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto text-left">
                  {guests.filter(g => g.rsvpStatus === false).map((g, idx) => (
                    <li key={idx} className="border-b border-red-800/40 pb-1.5 last:border-0 last:pb-0">
                      <span className="font-semibold text-red-200 block">{g.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-red-100/40 py-2 block italic text-center text-[10px]">Mindenki részt vesz!</span>
              )}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-red-950"></div>
            </div>
          </div>

          <div 
            className="bg-white p-4 sm:p-6 md:py-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-emerald-50/30 group relative cursor-pointer md:cursor-auto rounded-br-2xl md:rounded-tr-2xl"
            onClick={() => {
              if (window.innerWidth < 768 && allMessages.length > 0) {
                const msgText = allMessages.map(m => `${m.name}: ${m.additionalNotes}`).join('\n\n');
                window.alert(`MEGJEGYZÉSEK:\n\n${msgText}`);
              } else if (window.innerWidth < 768 && allMessages.length === 0) {
                window.alert(`Még senki sem küldött megjegyzést.`);
              }
            }}
          >
            <MessageSquare className="w-8 h-8 text-amber-600 mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
            <div className="text-3xl font-light text-emerald-950 mb-1">{stats.messages}</div>
            <div className="text-xs uppercase tracking-wider text-emerald-900/60 font-medium">Megjegyzések</div>
            <div className="text-[10px] text-emerald-900/40 mt-1 transition-colors group-hover:text-emerald-900/80 md:hidden">Kattints ide</div>
            <div className="text-[10px] text-emerald-900/40 mt-1 transition-colors group-hover:text-emerald-900/80 hidden md:block">Húzd ide az egeret</div>
            
            {/* Üzenetek tooltip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 p-5 bg-emerald-950 text-emerald-50 text-xs leading-relaxed font-light rounded-2xl shadow-2xl shadow-emerald-950/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100] cursor-default flex flex-col">
              <span className="block font-medium text-amber-400 mb-3 border-b border-emerald-800/50 pb-2 uppercase tracking-widest text-[10px] text-left">Összesített Megjegyzések</span>
              {allMessages.length > 0 ? (
                <ul className="space-y-3 max-h-48 overflow-y-auto pr-2 text-left">
                  {allMessages.map((msg, idx) => (
                    <li key={`msg-${idx}`} className="border-b border-emerald-800/40 pb-2 last:border-0 last:pb-0">
                      <span className="font-semibold text-emerald-200 block mb-0.5">{msg.name}</span>
                      <span className="text-emerald-100/80 block">{msg.additionalNotes}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-emerald-100/40 py-2 block italic text-center text-[10px]">Még senki nem küldött megjegyzést.</span>
              )}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-emerald-950"></div>
            </div>
          </div>
        </div>

        {/* Grafikon és Egyéb */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={hoverModuleClass + " lg:col-span-1 flex flex-col"}>
            <h2 className="text-sm uppercase tracking-widest text-emerald-900/60 font-medium mb-6">Meghívók statisztikája</h2>
            <div className="w-full h-64 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white py-1.5 px-3 rounded-lg shadow-lg shadow-emerald-900/10 border border-emerald-100 text-xs font-medium text-emerald-950">
                            {payload[0].name}: <span className="font-bold text-emerald-700 ml-1">{payload[0].value}</span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="45%"
                    innerRadius={85}
                    outerRadius={105}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-status-${index}`} fill={entry.color} className="transition-all duration-300 hover:opacity-80 outline-none cursor-pointer" />
                    ))}
                    <Label 
                      value={`${stats.attending}`} 
                      position="center" 
                      dy={-8}
                      fill="#064E3B" 
                      style={{ fontSize: '4rem', fontWeight: 300, fontFamily: 'serif' }} 
                    />
                    <Label 
                      value="Elfogadva" 
                      position="center" 
                      dy={32}
                      fill="#064E3B" 
                      style={{ fontSize: '0.70rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.6 }} 
                    />
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Demográfia Progress Bars */}
            <div className="mt-auto border-t border-emerald-50 pt-6 space-y-4">
               <div>
                  <div className="flex justify-between text-[10px] mb-1.5 uppercase tracking-widest">
                     <span className="text-emerald-900/60 font-medium">Felnőtt</span>
                     <span className="font-bold text-emerald-900">{payingSeats} fő</span>
                  </div>
                  <div className="w-full bg-emerald-50 h-2.5 rounded-full overflow-hidden">
                     <div className="bg-emerald-600 h-full rounded-full transition-all duration-1000" style={{ width: `${(payingSeats / Math.max(stats.totalHeads, 1)) * 100}%` }}></div>
                  </div>
               </div>
               <div>
                  <div className="flex justify-between text-[10px] mb-1.5 uppercase tracking-widest">
                     <span className="text-emerald-900/60 font-medium">Gyerek (0-2 év)</span>
                     <span className="font-bold text-emerald-900">{stats.kids0to3} fő</span>
                  </div>
                  <div className="w-full bg-emerald-50 h-2.5 rounded-full overflow-hidden">
                     <div className="bg-emerald-400 h-full rounded-full transition-all duration-1000" style={{ width: `${(stats.kids0to3 / Math.max(stats.totalHeads, 1)) * 100}%` }}></div>
                  </div>
               </div>
               <div className="pt-3 border-t border-emerald-50/60 flex justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-emerald-900/40 font-medium pt-1">Összesen:</span>
                  <span className="text-sm tracking-widest text-emerald-900 font-bold">{stats.totalHeads} fő</span>
               </div>
            </div>
          </div>

          {/* Vendéglista */}
          <div className={hoverModuleClass + " lg:col-span-2 flex flex-col"}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center flex-wrap gap-3">
                <h2 className="text-sm uppercase tracking-widest text-emerald-900/60 font-medium">Meghívottak Listája</h2>
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-1 rounded-full font-semibold border border-emerald-200 shadow-sm">
                    {stats.total} db meghívó
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap w-full sm:w-auto gap-2 mt-4 sm:mt-0">
                <button 
                  onClick={loadGuests}
                  className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-900 rounded-xl hover:bg-emerald-100 transition-colors text-xs font-medium uppercase tracking-wider"
                  title="Lista újratöltése"
                >
                  <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
                  Frissítés
                </button>
                <button 
                  onClick={exportToCSV}
                  className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 py-2.5 bg-emerald-900 text-white rounded-xl hover:bg-emerald-800 transition-colors text-xs font-medium uppercase tracking-wider shadow-sm"
                >
                  <Download size={14} />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="flex-1 relative rounded-xl border border-emerald-50 bg-white">
               {/* 1. Desktop View */}
               <div className="hidden md:block overflow-auto max-h-[500px]">
                 <table className="w-full text-left text-sm whitespace-nowrap relative">
                   <thead className="sticky top-0 bg-emerald-50/80 backdrop-blur-sm z-20 shadow-sm border-b border-emerald-100">
                     <tr className="text-emerald-900/50 uppercase tracking-widest text-[10px]">
                       <th className="py-4 font-medium bg-white">Név</th>
                       <th className="py-4 font-medium text-center bg-white">Állapot</th>
                       <th className="py-4 font-medium text-center bg-white">Felnőttek</th>
                       <th className="py-4 font-medium px-2 text-center">Gyerek</th>
                       <th className="py-4 font-medium text-right bg-white rounded-tr-lg pr-8 lg:pr-12">Műveletek</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-neutral-50 z-0 relative">
                     {guests.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="py-8 text-center text-emerald-900/40 italic">Nincs még senki a listán.</td>
                        </tr>
                     ) : guests.map(guest => {
                       const inviteUrl = `${window.location.origin}/?name=${encodeURIComponent(guest.name)}`;
                       return (
                       <tr key={guest.id} className="hover:bg-emerald-50/50 transition-colors group/row">
                         <td className="py-4 font-medium text-emerald-950">
                           {guest.name}
                           {guest.additionalNotes && (
                             <div 
                               className="relative group/tooltip inline-block ml-2 cursor-pointer top-0.5"
                               onClick={() => {
                                 if (window.innerWidth < 1024) {
                                   window.alert(`ÜZENET - ${guest.name}:\n\n${guest.additionalNotes}`);
                                 }
                               }}
                             >
                               <div className="text-emerald-400 hover:text-emerald-600 transition-colors flex items-center justify-center p-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100/50">
                                 <MessageSquare size={14} />
                               </div>
                               <div className="absolute top-full left-0 mt-3 w-64 sm:w-80 p-4 bg-emerald-950 text-emerald-50 text-xs leading-relaxed font-light rounded-xl shadow-2xl shadow-emerald-950/30 opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-300 z-[100] whitespace-normal pointer-events-none">
                                 <span className="block font-medium text-emerald-400 mb-1 border-b border-emerald-800 pb-1">Bővebb üzenet:</span>
                                 {guest.additionalNotes}
                                 <div className="absolute bottom-full left-3 w-4 h-4 bg-emerald-950 transform rotate-45 translate-y-1/2"></div>
                               </div>
                             </div>
                           )}
                         </td>
                         <td className="py-4 text-center">
                           {guest.rsvpStatus === true && <span className="inline-flex px-2 py-1 bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold rounded-full tracking-wider group-hover/row:shadow-sm transition-all text-center min-w-[70px]">Részt vesz</span>}
                           {guest.rsvpStatus === false && <span className="inline-flex px-2 py-1 bg-red-100 text-red-800 text-[10px] uppercase font-bold rounded-full tracking-wider group-hover/row:shadow-sm transition-all text-center min-w-[70px]">Nem jön</span>}
                           {guest.rsvpStatus === null && (
                             guest.hasOpened 
                             ? <span className="inline-flex px-2 py-1 bg-amber-100 text-amber-800 text-[10px] uppercase font-bold rounded-full tracking-wider group-hover/row:shadow-sm transition-all text-center min-w-[80px]">Megnyitotta</span>
                             : <span className="inline-flex px-2 py-1 bg-neutral-100 text-neutral-600 text-[10px] uppercase font-bold rounded-full tracking-wider group-hover/row:shadow-sm transition-all text-center min-w-[70px]">Elküldve</span>
                           )}
                         </td>
                         <td className="py-4 text-center text-emerald-900/70">{guest.guestCount > 0 ? Math.max(0, guest.guestCount - (guest.kids0to3 || 0)) : '-'}</td>
                         <td className="py-4 text-center text-emerald-900/70">{guest.kids0to3 > 0 ? guest.kids0to3 : '-'}</td>
                         <td className="py-4 text-right flex justify-end gap-2 pr-6 lg:pr-10">
                           <button onClick={() => window.open(inviteUrl, '_blank')} className="p-2 text-emerald-700/50 hover:text-emerald-900 hover:bg-emerald-100 rounded-lg transition-colors"><Eye size={16} /></button>
                           <button onClick={() => copyToClipboard(inviteUrl)} className="p-2 text-emerald-700/50 hover:text-emerald-900 hover:bg-emerald-100 rounded-lg transition-colors text-[10px] font-bold uppercase"><Link size={16} /></button>
                           <button onClick={() => handleDeleteGuest(guest.id)} className="p-2 text-red-500/50 hover:text-red-700 hover:bg-red-100 rounded-lg transition-colors"><Trash2 size={16} /></button>
                         </td>
                       </tr>
                       );
                     })}
                   </tbody>
                 </table>
               </div>
               
               {/* 2. Mobile View Cards */}
               <div className="md:hidden flex flex-col divide-y divide-emerald-50 max-h-[500px] overflow-y-auto w-full pr-2">
                   {guests.length === 0 ? (
                      <div className="p-8 text-center text-emerald-900/40 italic">Nincs még senki a listán.</div>
                   ) : guests.map(guest => {
                      const inviteUrl = `${window.location.origin}/?name=${encodeURIComponent(guest.name)}`;
                      return (
                        <div key={`mob-${guest.id}`} className="p-4 flex flex-col gap-3 hover:bg-emerald-50/30 transition-colors w-full">
                           <div className="flex justify-between items-start gap-2">
                             <div className="flex items-center gap-2 flex-wrap">
                               <span className="font-semibold text-emerald-950 text-sm">{guest.name}</span>
                                {guest.additionalNotes && (
                                  <button onClick={() => window.alert(`ÜZENET - ${guest.name}:\n\n${guest.additionalNotes}`)} className="text-emerald-500 hover:text-emerald-700 bg-emerald-50 rounded-full p-1 border border-emerald-100">
                                    <MessageSquare size={12} />
                                  </button>
                                )}
                             </div>
                             <div>
                                {guest.rsvpStatus === true && <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] uppercase font-bold rounded-md whitespace-nowrap">Részt vesz</span>}
                                {guest.rsvpStatus === false && <span className="inline-block px-2 py-0.5 bg-red-100 text-red-800 text-[9px] uppercase font-bold rounded-md whitespace-nowrap">Nem jön</span>}
                                {guest.rsvpStatus === null && (guest.hasOpened ? <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] uppercase font-bold rounded-md whitespace-nowrap">Megnyitotta</span> : <span className="inline-block px-2 py-0.5 bg-neutral-100 text-neutral-600 text-[9px] uppercase font-bold rounded-md whitespace-nowrap">Elküldve</span>)}
                             </div>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-2 text-xs text-emerald-900/70 border-y border-emerald-50/50 py-2">
                              <div className="flex items-center gap-2">
                                 <span className="font-medium text-emerald-900/50 uppercase text-[9px] tracking-widest">Felnőtt:</span>
                                 <span className="font-bold">{guest.guestCount > 0 ? Math.max(0, guest.guestCount - (guest.kids0to3 || 0)) : '-'}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                 <span className="font-medium text-emerald-900/50 uppercase text-[9px] tracking-widest">Gyerek:</span>
                                 <span className="font-bold">{guest.kids0to3 > 0 ? guest.kids0to3 : '-'}</span>
                              </div>
                           </div>
                           
                           <div className="flex items-center justify-end gap-2 mt-3">
                                <button onClick={() => window.open(inviteUrl, '_blank')} className="p-2 text-emerald-600 bg-emerald-50/80 hover:bg-emerald-100 rounded-lg border border-emerald-100"><Eye size={14} /></button>
                                <button onClick={() => copyToClipboard(inviteUrl)} className="p-2 text-emerald-600 bg-emerald-50/80 hover:bg-emerald-100 rounded-lg border border-emerald-100"><Link size={14} /></button>
                                <button onClick={() => handleDeleteGuest(guest.id)} className="p-2 text-red-500 bg-red-50/80 hover:bg-red-100 rounded-lg border border-red-100"><Trash2 size={14} /></button>
                           </div>
                        </div>
                      );
                   })}
               </div>
            </div>
          </div>
        </div>

        {/* Aktivitás Logok */}
        <div className={hoverModuleClass}>
          <h2 className="text-sm uppercase tracking-widest text-emerald-900/60 font-medium mb-6">Legutóbbi Aktivitás</h2>
          
          <div className="space-y-4">
            {activityLog.length === 0 ? (
              <p className="text-sm text-emerald-900/40 italic">Még nincs regisztrált aktivitás.</p>
            ) : activityLog.map(g => (
              <div key={`log-${g.id}`} className="flex items-center gap-4 p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-white transition-colors duration-300">
                <div className={`p-2 rounded-full shadow-sm ${
                  g.rsvpStatus === true ? 'bg-emerald-100 text-emerald-700' : 
                  g.rsvpStatus === false ? 'bg-red-100 text-red-700' : 
                  'bg-amber-100 text-amber-700'
                }`}>
                  {g.rsvpStatus === true ? <CheckCircle size={18} /> : 
                   g.rsvpStatus === false ? <XCircle size={18} /> : 
                   <MailOpen size={18} />}
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-emerald-950 mr-1">{g.name}</span> 
                  <span className="text-emerald-900/60 text-sm">
                    {g.rsvpStatus !== null 
                      ? (g.rsvpStatus ? 'visszaigazolta a részvételt.' : 'jelezte, hogy nem tud eljönni.') 
                      : 'megnyitotta a meghívót.'}
                  </span>
                </div>
                <div className="text-[10px] uppercase tracking-widest text-emerald-900/50 font-medium whitespace-nowrap">
                  {new Date(g.updatedAt || g.openTime).toLocaleString('hu-HU')}
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Admin;
