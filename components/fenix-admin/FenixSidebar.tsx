'use client';

import React from 'react';
import { Store, Product, Order, StorePlugin } from '@/lib/types';
import { getI18n } from '@/lib/i18n';
import {
  LayoutDashboard,
  Globe,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ExternalLink,
  KeyRound,
  ChevronDown,
  BookOpen,
  ShoppingBag,
  Megaphone,
  Gavel,
  Building2,
  Package,
  Boxes,
  Palette,
  Languages,
  Settings,
} from 'lucide-react';

export type FenixAdminTab =
  | 'dashboard'
  | 'products'
  | 'orders'
  | 'blog'
  | 'themes'
  | 'plugins'
  | 'translations'
  | 'license'
  | 'fenix-blog'
  | 'fenix-ecommerce'
  | 'fenix-subasta'
  | 'fenix-inmobiliaria'
  | 'fenix-anuncios'
  | 'settings'
  | 'super-admin'
  | 'super-admin-licenses'
  | 'saas-landing'
  | 'terminal'
  | 'storefront';

interface FenixSidebarProps {
  currentStore: Store;
  products: Product[];
  orders: Order[];
  plugins: StorePlugin[];
  activeTab: FenixAdminTab;
  onSelectTab: (tab: FenixAdminTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onGoToStorefront: () => void;
}

export const FenixSidebar: React.FC<FenixSidebarProps> = ({
  currentStore,
  products: _products,
  orders: _orders,
  plugins: _plugins,
  activeTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  onGoToStorefront,
}) => {
  const t = getI18n(currentStore.adminLanguage);

  return (
    <aside
      className={`bg-[#1d2327] text-zinc-300 flex flex-col justify-between select-none shrink-0 transition-all duration-200 border-r border-[#2c3338] z-40 ${
        isCollapsed ? 'w-14' : 'w-60'
      }`}
      style={{ minHeight: 'calc(100vh - 36px)' }}
    >
      {/* Top Section */}
      <div className="flex-1 flex flex-col">
        {/* Active Store Header Widget in Sidebar */}
        {!isCollapsed && (
          <div className="p-3 bg-[#161a1d] border-b border-[#2c3338]">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white shadow-sm shrink-0"
                style={{ backgroundColor: currentStore.primaryColor }}
              >
                {currentStore.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="truncate">
                <h3 className="text-xs font-bold text-white truncate leading-snug">
                  {currentStore.name}
                </h3>
                <p className="text-[10px] text-zinc-400 font-mono truncate">
                  /{currentStore.slug}
                </p>
              </div>
            </div>

            <button
              onClick={onGoToStorefront}
              className="mt-2 w-full py-1 px-2 rounded bg-[#2c3338] hover:bg-[#2271b1] text-zinc-200 hover:text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>{t.sidebar.viewStoreOnline}</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </button>
          </div>
        )}

        {/* Menu Items List - ONLY Escritorio and Mi Licencia FX */}
        <nav className="py-2 overflow-y-auto flex-1 space-y-1">
          {/* 1. ESCRITORIO */}
          <div className="relative group">
            <button
              onClick={() => onSelectTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-medium transition text-left relative ${
                activeTab === 'dashboard'
                  ? 'bg-[#2271b1] text-white font-semibold shadow-inner'
                  : 'text-zinc-300 hover:bg-[#13171a] hover:text-white'
              }`}
              title={isCollapsed ? t.sidebar.dashboard : undefined}
            >
              {activeTab === 'dashboard' && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-white"></span>
              )}
              <LayoutDashboard className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-white" />
              {!isCollapsed && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{t.sidebar.dashboard}</span>
                </div>
              )}
            </button>

            {isCollapsed && (
              <div className="absolute left-full top-0 ml-1 w-44 bg-[#2c3338] text-zinc-200 border border-[#3c434a] rounded-r shadow-2xl py-1 hidden group-hover:block z-50 text-xs">
                <div
                  onClick={() => onSelectTab('dashboard')}
                  className="px-3 py-1.5 font-bold text-white hover:bg-[#2271b1] cursor-pointer"
                >
                  {t.sidebar.dashboard}
                </div>
              </div>
            )}
          </div>

          {/* 2. MI LICENCIA FENIX (CON TODOS LOS SUBMENÚS) */}
          <div className="relative group">
            <button
              onClick={() => onSelectTab('license')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition text-left relative ${
                activeTab === 'license' ||
                activeTab === 'fenix-blog' ||
                activeTab === 'fenix-ecommerce' ||
                activeTab === 'fenix-anuncios' ||
                activeTab === 'fenix-subasta' ||
                activeTab === 'fenix-inmobiliaria' ||
                activeTab === 'products' ||
                activeTab === 'orders' ||
                activeTab === 'themes' ||
                activeTab === 'plugins' ||
                activeTab === 'translations' ||
                activeTab === 'settings'
                  ? 'bg-[#2271b1] text-white font-semibold shadow-inner'
                  : 'text-zinc-300 hover:bg-[#13171a] hover:text-white'
              }`}
              title={isCollapsed ? t.sidebar.myLicense : undefined}
            >
              {(activeTab === 'license' ||
                activeTab === 'fenix-blog' ||
                activeTab === 'fenix-ecommerce' ||
                activeTab === 'fenix-anuncios' ||
                activeTab === 'fenix-subasta' ||
                activeTab === 'fenix-inmobiliaria' ||
                activeTab === 'products' ||
                activeTab === 'orders' ||
                activeTab === 'themes' ||
                activeTab === 'plugins' ||
                activeTab === 'translations' ||
                activeTab === 'settings') && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400"></span>
              )}
              <div className="flex items-center gap-3 truncate">
                <KeyRound className="w-4 h-4 shrink-0 text-amber-400 group-hover:text-amber-300" />
                {!isCollapsed && <span className="truncate">{t.sidebar.myLicense}</span>}
              </div>

              {!isCollapsed && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    FX
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform" />
                </div>
              )}
            </button>

            {/* Submenús desplegados en modo normal */}
            {!isCollapsed && (
              <div className="bg-[#14171a] border-l-2 border-amber-500/40 ml-4 my-1 py-1 space-y-0.5 rounded-r">
                {/* Submenú: Resumen & Dominios */}
                <button
                  onClick={() => onSelectTab('license')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'license'
                      ? 'text-amber-300 bg-[#2271b1]/40 font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                    <span className="truncate">Resumen & Dominios</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-500">.store</span>
                </button>

                {/* Submenú: Fenix Blog */}
                <button
                  onClick={() => onSelectTab('fenix-blog')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'fenix-blog'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate">Fenix Blog</span>
                  </div>
                  <span className="text-[9px] font-mono text-indigo-300/80 bg-indigo-950/60 px-1 rounded">
                    blog.
                  </span>
                </button>

                {/* Submenú: Fenix E-commerce */}
                <button
                  onClick={() => onSelectTab('fenix-ecommerce')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'fenix-ecommerce'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Fenix E-commerce</span>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-300/80 bg-emerald-950/60 px-1 rounded">
                    latotaltienda.com
                  </span>
                </button>

                {/* Submenú: Fenix Anuncios */}
                <button
                  onClick={() => onSelectTab('fenix-anuncios')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'fenix-anuncios'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Megaphone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="truncate">Fenix Anuncios</span>
                  </div>
                  <span className="text-[9px] font-mono text-purple-300/80 bg-purple-950/60 px-1 rounded">
                    anuncios.
                  </span>
                </button>

                {/* Submenú: Fenix Subasta */}
                <button
                  onClick={() => onSelectTab('fenix-subasta')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'fenix-subasta'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Gavel className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">Fenix Subasta</span>
                  </div>
                  <span className="text-[9px] font-mono text-amber-300/80 bg-amber-950/60 px-1 rounded">
                    subasta.fenixcms.es
                  </span>
                </button>

                {/* Submenú: Fenix Inmobiliaria */}
                <button
                  onClick={() => onSelectTab('fenix-inmobiliaria')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'fenix-inmobiliaria'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Building2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="truncate">Fenix Inmobiliaria</span>
                  </div>
                  <span className="text-[9px] font-mono text-blue-300/80 bg-blue-950/60 px-1 rounded">
                    inmo.
                  </span>
                </button>

                {/* Submenú: Temas Visuales */}
                <button
                  onClick={() => onSelectTab('themes')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'themes'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Palette className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span className="truncate">Temas Visuales</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded">
                    Diseño
                  </span>
                </button>

                {/* Submenú: Plugins */}
                <button
                  onClick={() => onSelectTab('plugins')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'plugins'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Boxes className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">Plugins & Módulos</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded">
                    Módulos
                  </span>
                </button>

                {/* Submenú: Multi-idioma */}
                <button
                  onClick={() => onSelectTab('translations')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'translations'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Languages className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span className="truncate">{t.sidebar.multilingual}</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded">
                    IA
                  </span>
                </button>

                {/* Submenú: Ajustes */}
                <button
                  onClick={() => onSelectTab('settings')}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-medium transition text-left ${
                    activeTab === 'settings'
                      ? 'text-white bg-[#2271b1] font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#1e2327]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Settings className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{t.sidebar.settings}</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1 rounded">
                    Config
                  </span>
                </button>
              </div>
            )}

            {/* Hover tooltip menu en modo colapsado */}
            {isCollapsed && (
              <div className="absolute left-full top-0 ml-1 w-56 bg-[#2c3338] text-zinc-200 border border-[#3c434a] rounded-r shadow-2xl py-1 hidden group-hover:block z-50 text-xs max-h-[85vh] overflow-y-auto">
                <div
                  onClick={() => onSelectTab('license')}
                  className="px-3 py-1.5 font-bold text-amber-400 hover:bg-[#2271b1] hover:text-white cursor-pointer border-b border-[#3c434a] flex items-center justify-between"
                >
                  <span>{t.sidebar.myLicense}</span>
                  <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-1 rounded">FX</span>
                </div>
                <div
                  onClick={() => onSelectTab('fenix-blog')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Fenix Blog</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">blog.</span>
                </div>
                <div
                  onClick={() => onSelectTab('fenix-ecommerce')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Fenix E-commerce</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">latotaltienda.com</span>
                </div>
                <div
                  onClick={() => onSelectTab('fenix-anuncios')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-3.5 h-3.5 text-purple-400" />
                    <span>Fenix Anuncios</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">anuncios.</span>
                </div>
                <div
                  onClick={() => onSelectTab('fenix-subasta')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Gavel className="w-3.5 h-3.5 text-amber-400" />
                    <span>Fenix Subasta</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">subasta.fenixcms.es</span>
                </div>
                <div
                  onClick={() => onSelectTab('fenix-inmobiliaria')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>Fenix Inmobiliaria</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">inmo.</span>
                </div>
                <div
                  onClick={() => onSelectTab('themes')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Palette className="w-3.5 h-3.5 text-pink-400" />
                    <span>Temas Visuales</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">Diseño</span>
                </div>
                <div
                  onClick={() => onSelectTab('plugins')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Boxes className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Plugins & Módulos</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">Módulos</span>
                </div>
                <div
                  onClick={() => onSelectTab('translations')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Languages className="w-3.5 h-3.5 text-violet-400" />
                    <span>{t.sidebar.multilingual}</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">IA</span>
                </div>
                <div
                  onClick={() => onSelectTab('settings')}
                  className="px-3 py-1.5 text-zinc-300 hover:bg-[#2271b1] hover:text-white cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Settings className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{t.sidebar.settings}</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400">Config</span>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Security & Multi-tenant Rule Mini Card */}
        {!isCollapsed && (
          <div className="p-3 mx-2 my-2 bg-[#121417] border border-[#2c3338] rounded text-[10px] space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.common.tenantIsolation}</span>
            </div>
            <p className="text-zinc-400 font-mono text-[9px] break-all">
              where: &#123; storeId: &apos;{currentStore.id}&apos; &#125;
            </p>
          </div>
        )}
      </div>

      {/* Bottom: Collapse / Expand Menu Button */}
      <div className="p-2 border-t border-[#2c3338] bg-[#161a1d]">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-zinc-400 hover:text-white hover:bg-[#2c3338] rounded transition"
          title={isCollapsed ? t.sidebar.collapseMenu : t.sidebar.collapseMenu}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 mx-auto" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-[11px] font-medium">{t.sidebar.collapseMenu}</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
