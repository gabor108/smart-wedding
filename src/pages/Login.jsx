import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Bejelentkezés";
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    // Egyszerű bejelentkezés szimulálása
    if (username === 'admin' && password === 'admin') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('Helytelen felhasználónév vagy jelszó!');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6 font-sans relative overflow-hidden">

      
      {/* Design háttérfények */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl opacity-50 pointer-events-none animate-pulse" style={{ animationDuration: '4s' }}></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl opacity-50 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>

      <div className="bg-white/80 backdrop-blur-xl w-full max-w-md p-10 rounded-[2rem] border border-white/60 animate-in fade-in slide-in-from-bottom-12 duration-1000 relative z-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-emerald-800" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-serif text-emerald-950 mb-2">Adminisztráció</h1>
          <p className="text-emerald-900/60 text-sm font-light">Jelentkezz be az admin felülethez</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-sm font-medium text-center animate-in slide-in-from-top-2 fade-in duration-300">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="block text-xs font-medium tracking-wider uppercase text-emerald-900/70">Felhasználónév</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" strokeWidth={1.5} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-neutral-50 border border-emerald-100 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-emerald-950"
                placeholder="admin"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium tracking-wider uppercase text-emerald-900/70">Jelszó</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" strokeWidth={1.5} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-50 border border-emerald-100 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all text-emerald-950"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 bg-emerald-900 hover:bg-emerald-950 text-white rounded-xl font-medium tracking-wide transition-colors shadow-lg shadow-emerald-900/20 mt-4"
          >
            Belépés
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
