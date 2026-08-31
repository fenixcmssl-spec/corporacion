'use client';

import React, { useState } from 'react';
import { Store, Order, Product } from '@/lib/types';
import { getI18n, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/lib/i18n';
import {
  Globe,
  Home,
  Plus,
  Bell,
  User,
  ShieldCheck,
  Terminal,
  ExternalLink,
  ChevronDown,
  Building2,
  Package,
  ShoppingBag,
  RefreshCw,
  DollarSign,
  BookOpen,
  Languages,
  Check,
  Sparkles,
} from 'lucide-react';

interface FenixAdminBarProps {
  currentStore: Store;
  stores: Store[];
  orders: Order[];
  products: Product[];
  activeView: string;
  onNavigate: (view: string) => void;
  onSelectStore: (store: Store) => void;
  onOpenCreateStoreModal: () => void;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
  onChangeAdminLanguage?: (lang: SupportedLanguage) => void;
}

export const FenixAdminBar: React.FC<FenixAdminBarProps> = ({
  currentStore,
  stores,
  orders,
  products,
  activeView,
  onNavigate,
  onSelectStore,
  onOpenCreateStoreModal,
  onRefreshData,
  isRefreshing,
  onChangeAdminLanguage,
}) => {
  const [showLangMenu, setShowLangMenu] = useState(false);

  const t = getI18n(currentStore.adminLanguage);
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const lowStock = products.filter((p) => p.stock <= 5).length;

  const currentLangObj = SUPPORTED_LANGUAGES.find(
    (l) => l.code === (currentStore.adminLanguage || 'es')
  ) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="h-9 bg-[#1d2327] border-b border-[#2c3338] text-zinc-300 text-xs flex items-center justify-between px-3 select-none sticky top-0 z-50 shadow-sm font-sans">
      {/* Left side items */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* FenixCMS Logo */}
        <div className="relative group">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#2c3338] hover:text-white rounded transition text-zinc-200"
            title={t.adminBar.aboutFenix}
          >
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 flex items-center justify-center text-[9px] font-black text-black font-mono shadow-sm">
              FX
            </div>
            <span className="font-bold hidden md:inline text-white text-[11px] tracking-wide">
              FenixCMS
            </span>
          </button>

          {/* Logo Dropdown */}
          <div className="absolute left-0 top-full mt-0.5 w-52 bg-[#2c3338] border border-[#3c434a] rounded shadow-xl py-1 hidden group-hover:block z-50 text-xs">
            <div className="px-3 py-1.5 text-[11px] text-zinc-400 font-semibold border-b border-[#3c434a]">
              {t.adminBar.coreVersion}
            </div>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200"
            >
              {t.adminBar.aboutFenix}
            </button>
            <button
              onClick={() => onNavigate('super-admin')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200"
            >
              {t.adminBar.sitesNetwork}
            </button>
            <button
              onClick={() => onNavigate('super-admin-licenses')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-amber-200 flex items-center justify-between"
            >
              <span>{t.adminBar.saasLicenses}</span>
              <DollarSign className="w-3 h-3" />
            </button>
            <button
              onClick={() => onNavigate('saas-landing')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-blue-300 flex items-center justify-between"
            >
              <span>{t.adminBar.saasLanding}</span>
              <Globe className="w-3 h-3" />
            </button>
            <button
              onClick={() => onNavigate('terminal')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-amber-300 border-t border-[#3c434a]"
            >
              {t.adminBar.serverOps}
            </button>
          </div>
        </div>

        {/* Current Store / Visitar Tienda Link */}
        <div className="relative group">
          <button
            className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#2c3338] hover:text-white rounded transition text-zinc-200 font-medium"
          >
            <Home className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white" />
            <span className="max-w-[120px] sm:max-w-[180px] truncate text-[11px]">{currentStore.name}</span>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          {/* Site Menu Dropdown */}
          <div className="absolute left-0 top-full mt-0.5 w-60 bg-[#2c3338] border border-[#3c434a] rounded shadow-xl py-1 hidden group-hover:block z-50 text-xs">
            <button
              onClick={() => onNavigate('storefront')}
              className="w-full text-left px-3 py-2 hover:bg-[#2271b1] hover:text-white transition text-emerald-400 flex items-center justify-between font-semibold"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" />
                {t.common.viewStore}
              </span>
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200"
            >
              {t.sidebar.dashboard}
            </button>
            <button
              onClick={() => onNavigate('themes')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200"
            >
              {t.sidebar.settings}
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200"
            >
              {t.dashboard.addProduct}
            </button>
          </div>
        </div>

        {/* Tenant Switcher (Mis Sitios) */}
        <div className="relative group hidden sm:block">
          <button
            className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#2c3338] hover:text-white rounded transition text-zinc-300 text-[11px]"
          >
            <Building2 className="w-3.5 h-3.5 text-zinc-400" />
            <span>{t.adminBar.sitesNetwork} ({stores.length})</span>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          <div className="absolute left-0 top-full mt-0.5 w-64 bg-[#2c3338] border border-[#3c434a] rounded shadow-xl py-1 hidden group-hover:block z-50 text-xs">
            <div className="px-3 py-1 text-[10px] uppercase font-bold text-zinc-400 border-b border-[#3c434a]">
              {t.adminBar.switchTenant}
            </div>
            <div className="max-h-60 overflow-y-auto">
              {stores.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectStore(s)}
                  className={`w-full text-left px-3 py-2 hover:bg-[#2271b1] hover:text-white transition flex items-center justify-between ${
                    s.id === currentStore.id ? 'bg-[#3c434a] text-amber-300 font-semibold' : 'text-zinc-200'
                  }`}
                >
                  <div className="truncate">
                    <p className="truncate text-xs">{s.name}</p>
                    <p className="text-[10px] text-zinc-400 font-mono">/store/{s.slug}</p>
                  </div>
                  {s.id === currentStore.id && (
                    <span className="text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-700 px-1 rounded">
                      {t.common.active}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="p-1.5 border-t border-[#3c434a]">
              <button
                onClick={onOpenCreateStoreModal}
                className="w-full text-center py-1 bg-orange-600 hover:bg-orange-500 text-white rounded text-xs font-semibold transition"
              >
                + {t.adminBar.quickCreateStore}
              </button>
            </div>
          </div>
        </div>

        {/* Quick "+ Añadir" Menu */}
        <div className="relative group">
          <button className="flex items-center gap-1 px-2 py-1 hover:bg-[#2c3338] hover:text-white rounded transition text-zinc-300 text-[11px]">
            <Plus className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">{t.adminBar.newMenu}</span>
          </button>

          <div className="absolute left-0 top-full mt-0.5 w-48 bg-[#2c3338] border border-[#3c434a] rounded shadow-xl py-1 hidden group-hover:block z-50 text-xs">
            <button
              onClick={() => onNavigate('products')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <Package className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.adminBar.newProduct}</span>
            </button>
            <button
              onClick={() => onNavigate('fenix-blog')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <BookOpen className="w-3.5 h-3.5 text-purple-400" />
              <span>{t.adminBar.newPost}</span>
            </button>
            <button
              onClick={() => onNavigate('fenix-subasta')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.adminBar.newAuction}</span>
            </button>
            <button
              onClick={() => onNavigate('fenix-inmobiliaria')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.adminBar.newProperty}</span>
            </button>
            <button
              onClick={() => onNavigate('fenix-anuncios')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <Package className="w-3.5 h-3.5 text-purple-400" />
              <span>{t.adminBar.newAd}</span>
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.dashboard.orderNumber}</span>
            </button>
            <button
              onClick={onOpenCreateStoreModal}
              className="w-full text-left px-3 py-1.5 hover:bg-[#2271b1] hover:text-white transition text-zinc-200 flex items-center gap-2 border-t border-[#3c434a]"
            >
              <Building2 className="w-3.5 h-3.5 text-orange-400" />
              <span>{t.adminBar.newStore}</span>
            </button>
          </div>
        </div>

        {/* Isolation Tenant ID Badge */}
        <div className="hidden lg:flex items-center gap-1 bg-[#121417] px-2 py-0.5 rounded border border-[#2c3338] text-[10px] font-mono text-amber-300">
          <ShieldCheck className="w-3 h-3 text-amber-400" />
          <span>storeId: &quot;{currentStore.id}&quot;</span>
        </div>
      </div>

      {/* Right side items */}
      <div className="flex items-center gap-2">
        {/* Language Switcher for Admin Panel (Backoffice) */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 bg-[#262c30] hover:bg-[#32393f] text-zinc-200 border border-[#3c434a] px-2 py-1 rounded text-xs transition shadow-sm"
            title={t.settings.adminLanguageTitle}
          >
            <span className="text-sm">{currentLangObj.flag}</span>
            <span className="font-semibold text-[11px] hidden sm:inline">{currentLangObj.nativeName}</span>
            <span className="font-semibold text-[11px] uppercase sm:hidden">{currentLangObj.code}</span>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-[#2c3338] border border-[#3c434a] rounded shadow-2xl py-1 z-50 text-xs animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider border-b border-[#3c434a]">
                {t.settings.adminLanguageTitle}
              </div>
              {SUPPORTED_LANGUAGES.map((lang) => {
                const isSelected = (currentStore.adminLanguage || 'es') === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setShowLangMenu(false);
                      if (onChangeAdminLanguage) {
                        onChangeAdminLanguage(lang.code);
                      }
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#2271b1] text-white font-bold'
                        : 'text-zinc-200 hover:bg-[#3c434a]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Refresh button */}
        {onRefreshData && (
          <button
            onClick={onRefreshData}
            disabled={isRefreshing}
            className="p-1 hover:bg-[#2c3338] rounded text-zinc-400 hover:text-white transition"
            title="Sincronizar datos"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-orange-400' : ''}`} />
          </button>
        )}

        {/* Notifications (Pending orders or low stock) */}
        {(pendingOrders > 0 || lowStock > 0) && (
          <button
            onClick={() => onNavigate(pendingOrders > 0 ? 'orders' : 'products')}
            className="flex items-center gap-1 bg-amber-950/80 text-amber-300 border border-amber-800/80 px-2 py-0.5 rounded text-[10px] font-semibold hover:bg-amber-900 transition"
            title={`${pendingOrders} ${t.adminBar.pendingOrdersNotice}, ${lowStock} ${t.adminBar.lowStockNotice}`}
          >
            <Bell className="w-3 h-3 text-amber-400" />
            <span>{pendingOrders + lowStock}</span>
          </button>
        )}

        {/* Terminal Ops Quick Access */}
        <button
          onClick={() => onNavigate('terminal')}
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] transition ${
            activeView === 'terminal'
              ? 'bg-amber-500 text-black font-bold'
              : 'text-zinc-400 hover:text-white hover:bg-[#2c3338]'
          }`}
          title={t.adminBar.serverOps}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">VPS Ops</span>
        </button>

        {/* User Account / Admin Profile */}
        <div className="relative group">
          <button className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#2c3338] hover:text-white rounded transition text-zinc-200">
            <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[9px] font-bold text-white">
              A
            </div>
            <span className="text-[11px] hidden sm:inline">admin</span>
          </button>

          <div className="absolute right-0 top-full mt-0.5 w-48 bg-[#2c3338] border border-[#3c434a] rounded shadow-xl py-2 px-3 hidden group-hover:block z-50 text-xs space-y-1.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#3c434a]">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                A
              </div>
              <div className="truncate">
                <p className="font-bold text-white truncate">Admin</p>
                <p className="text-[10px] text-zinc-400 truncate">{currentStore.ownerEmail}</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('settings')}
              className="w-full text-left py-1 text-zinc-300 hover:text-white"
            >
              {t.sidebar.settings}
            </button>
            <button
              onClick={() => onNavigate('super-admin')}
              className="w-full text-left py-1 text-zinc-300 hover:text-white"
            >
              {t.adminBar.sitesNetwork}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
