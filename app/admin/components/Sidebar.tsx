'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Sidebar({ dict, currentLocale }: { dict: any, currentLocale: string }) {
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [isLicenciaOpen, setIsLicenciaOpen] = useState(false);
  const router = useRouter();

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    document.cookie = `NEXT_LOCALE=${e.target.value}; path=/`;
    router.refresh(); // Recarga Next.js instantáneamente con el nuevo idioma
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-10 h-screen overflow-y-auto">
      {/* LOGO FÉNIX */}
      <div className="py-8 border-b border-slate-800 flex flex-col items-center">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 mb-3 drop-shadow-2xl">
          <defs>
            <linearGradient id="phoenixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="50%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
            <radialGradient id="sunburst" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#ca8a04" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="75" fill="url(#sunburst)" />
          <g stroke="#facc15" strokeWidth="3" strokeLinecap="round" opacity="0.8">
            <line x1="100" y1="15" x2="100" y2="40" />
            <line x1="100" y1="160" x2="100" y2="185" />
            <line x1="15" y1="100" x2="40" y2="100" />
            <line x1="160" y1="100" x2="185" y2="100" />
            <line x1="40" y1="40" x2="58" y2="58" />
            <line x1="160" y1="160" x2="142" y2="142" />
            <line x1="40" y1="160" x2="58" y2="142" />
            <line x1="160" y1="40" x2="142" y2="58" />
          </g>
          <path d="M100 45 C 120 45, 130 80, 170 60 C 150 95, 155 120, 115 110 C 110 145, 125 170, 100 190 C 75 170, 90 145, 85 110 C 45 120, 50 95, 30 60 C 70 80, 80 45, 100 45 Z" fill="url(#phoenixGradient)" />
          <circle cx="100" cy="70" r="8" fill="#991b1b" />
          <path d="M100 64 Q 112 64, 118 68 Q 112 72, 100 72 Z" fill="#facc15" />
        </svg>
        <div className="text-xl font-black tracking-widest text-white uppercase">FenixCMS</div>
      </div>

      {/* NAVEGACIÓN */}
      <nav className="flex-1 py-6 px-4 space-y-2 text-sm font-medium">
        <Link href="/admin" className="flex items-center px-4 py-3 bg-blue-600 text-white rounded-lg shadow-sm">
          <span className="mr-3">📊</span> {dict.dashboard}
        </Link>

        <div>
          <button onClick={() => setIsBlogOpen(!isBlogOpen)} className="w-full flex items-center justify-between px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
            <div className="flex items-center"><span className="mr-3">📝</span> {dict.blog}</div>
            <span className="text-xs">{isBlogOpen ? '▲' : '▼'}</span>
          </button>
          {isBlogOpen && (
            <div className="mt-1 ml-4 pl-4 border-l border-slate-700 space-y-1">
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.post}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.pages}</Link>
            </div>
          )}
        </div>

        <Link href="#" className="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
          <span className="mr-3">🖼️</span> {dict.media}
        </Link>

        <div>
          <button onClick={() => setIsLicenciaOpen(!isLicenciaOpen)} className="w-full flex items-center justify-between px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
            <div className="flex items-center"><span className="mr-3">🧩</span> {dict.license}</div>
            <span className="text-xs">{isLicenciaOpen ? '▲' : '▼'}</span>
          </button>
          {isLicenciaOpen && (
            <div className="mt-1 ml-4 pl-4 border-l border-slate-700 space-y-1">
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.ecommerce}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.realestate}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.ads}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.auction}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.hotel}</Link>
              <Link href="#" className="block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">{dict.restaurant}</Link>
            </div>
          )}
        </div>

        <Link href="#" className="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
          <span className="mr-3">⚙️</span> {dict.settings}
        </Link>
      </nav>

      {/* SELECTOR DE IDIOMA */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center text-slate-400 mb-2 px-2 text-xs uppercase tracking-wider">{dict.language}</div>
        <select 
          value={currentLocale} 
          onChange={changeLanguage}
          className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="es">🇪🇸 Español</option>
          <option value="en">🇬🇧 English</option>
          <option value="it">🇮🇹 Italiano</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="de">🇩🇪 Deutsch</option>
          <option value="pt">🇵🇹 Português</option>
        </select>
      </div>
    </aside>
  );
}
