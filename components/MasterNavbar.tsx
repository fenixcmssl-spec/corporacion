import React from 'react';
import { Store } from '@/lib/types';
import { ShieldCheck, Building2, ExternalLink, ChevronDown, Terminal, Sparkles, Layers, ShoppingBag } from 'lucide-react';

interface MasterNavbarProps {
  activeView: 'super-admin' | 'client-admin' | 'storefront' | 'terminal';
  setActiveView: (view: 'super-admin' | 'client-admin' | 'storefront' | 'terminal') => void;
  stores: Store[];
  currentStore: Store;
  onSelectStore: (store: Store) => void;
  onOpenCreateStoreModal: () => void;
}

export const MasterNavbar: React.FC<MasterNavbarProps> = ({
  activeView,
  setActiveView,
  stores,
  currentStore,
  onSelectStore,
  onOpenCreateStoreModal,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950 text-zinc-100 border-b border-zinc-800 shadow-md">
      {/* Top micro-bar: Architecture Status & Isolation Rule */}
      <div className="bg-zinc-900/90 px-4 py-1 text-xs border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            PM2: fenixcms (ONLINE)
          </span>
          <span className="text-zinc-500 hidden sm:inline">|</span>
          <span className="text-zinc-400 hidden sm:inline">
            PostgreSQL Multi-tenant: <strong className="text-zinc-200">Prisma v7.9.1</strong>
          </span>
          <span className="text-zinc-500 hidden md:inline">|</span>
          <span className="text-amber-400/90 font-mono hidden md:inline">
            Aislamiento Tenant: <span className="bg-amber-950/60 text-amber-300 px-1.5 py-0.5 rounded border border-amber-800/50">storeId = &quot;{currentStore.id}&quot;</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-blue-950/80 text-blue-300 text-[11px] px-2 py-0.5 rounded border border-blue-800/60 font-mono flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-blue-400" />
            Middleware: x-store-id Validated
          </span>
          <button
            onClick={() => setActiveView('terminal')}
            className="text-zinc-400 hover:text-zinc-100 text-[11px] flex items-center gap-1 bg-zinc-800/70 hover:bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700 transition"
          >
            <Terminal className="w-3 h-3 text-amber-400" />
            VPS Ops Console
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 flex items-center justify-center font-bold text-zinc-950 shadow-lg shadow-orange-500/20 font-mono tracking-wider">
            FX
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-white">FenixCMS</span>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-orange-950 text-orange-400 border border-orange-800/60 px-1.5 py-0.2 rounded">SaaS</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-none">Multi-Tenant • Multi-Domain • Multilingual</p>
          </div>
        </div>

        {/* View Switcher Pills */}
        <nav className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setActiveView('super-admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeView === 'super-admin'
                ? 'bg-zinc-800 text-white shadow-sm font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">Super Admin</span>
            <span className="sm:hidden">SaaS</span>
          </button>

          <button
            onClick={() => setActiveView('client-admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeView === 'client-admin'
                ? 'bg-blue-600 text-white shadow-sm font-semibold shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-blue-200" />
            <span className="hidden sm:inline">Client Admin (/padmin)</span>
            <span className="sm:hidden">/padmin</span>
          </button>

          <button
            onClick={() => setActiveView('storefront')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeView === 'storefront'
                ? 'bg-emerald-600 text-white shadow-sm font-semibold shadow-emerald-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-200" />
            <span className="hidden sm:inline">Tienda Pública</span>
            <span className="sm:hidden">Tienda</span>
          </button>

          <button
            onClick={() => setActiveView('terminal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeView === 'terminal'
                ? 'bg-amber-600 text-white shadow-sm font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden md:inline">Reglas & Binomios</span>
            <span className="md:hidden">Terminal</span>
          </button>
        </nav>

        {/* Tenant Selector Dropdown */}
        <div className="flex items-center gap-2">
          <div className="relative group">
            <button className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-850 px-3 py-1.5 rounded-lg border border-zinc-800 text-xs font-medium text-zinc-200 transition">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentStore.primaryColor }}></span>
              <span className="max-w-[130px] truncate font-medium">{currentStore.name}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500 group-hover:text-zinc-300" />
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-1 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl py-1 hidden group-hover:block z-50">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider border-b border-zinc-800">
                Cambiar Tenant Activo
              </div>
              {stores.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectStore(s)}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-zinc-800 transition ${
                    s.id === currentStore.id ? 'bg-zinc-800/80 text-blue-400 font-semibold' : 'text-zinc-300'
                  }`}
                >
                  <div className="truncate">
                    <p className="font-medium truncate">{s.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">ID: {s.id} • /{s.slug}</p>
                  </div>
                  {s.id === currentStore.id && (
                    <span className="text-[10px] bg-blue-950 text-blue-400 px-1.5 py-0.5 rounded border border-blue-800">Activo</span>
                  )}
                </button>
              ))}

              <div className="p-1.5 border-t border-zinc-800">
                <button
                  onClick={onOpenCreateStoreModal}
                  className="w-full text-center py-1.5 text-xs bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-medium transition"
                >
                  + Crear Nueva Tienda
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
