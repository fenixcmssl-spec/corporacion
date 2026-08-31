import React from 'react';
import { Store, Product, Order, StoreTheme, StorePlugin } from '@/lib/types';
import { getI18n } from '@/lib/i18n';
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Languages,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  ExternalLink,
  Plus,
  Zap,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Gavel,
  Building2,
} from 'lucide-react';

interface FenixDashboardProps {
  store: Store;
  products: Product[];
  orders: Order[];
  themes: StoreTheme[];
  plugins: StorePlugin[];
  onNavigate: (tab: any) => void;
  onRefreshData: () => void;
  onGoToStorefront: () => void;
}

export const FenixDashboard: React.FC<FenixDashboardProps> = ({
  store,
  products,
  orders,
  themes,
  plugins,
  onNavigate,
  onRefreshData,
  onGoToStorefront,
}) => {
  const t = getI18n(store.adminLanguage);
  const totalSales = orders.reduce((acc, o) => (o.status !== 'cancelled' ? acc + o.totalAmount : acc), 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const lowStockProducts = products.filter((p) => p.stock <= 5);
  const activePlugins = plugins.filter((p) => p.enabled).length;
  const currentTheme = themes.find((t) => t.id === store.activeThemeId) || themes[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Fenix Welcome Banner */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.sidebar.dashboard} • {store.name}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {t.dashboard.welcome} {store.name}
            </h1>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              {t.dashboard.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onRefreshData}
              className="p-2 bg-[#2c3338] hover:bg-[#3c434a] text-zinc-200 rounded-lg transition border border-[#3c434a]"
              title="Sincronizar"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onGoToStorefront}
              className="inline-flex items-center gap-2 bg-[#00a32a] hover:bg-[#008a20] text-white font-bold px-4 py-2.5 rounded-lg text-xs shadow-md transition transform active:scale-95"
            >
              <Globe className="w-4 h-4" />
              <span>{t.common.viewStore}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick Setup Shortcuts Bar */}
        <div className="mt-6 pt-5 border-t border-[#2c3338] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <button
            onClick={() => onNavigate('products')}
            className="flex items-center gap-2 p-2.5 bg-[#161a1d] hover:bg-[#2271b1] hover:text-white rounded-lg transition text-zinc-300 text-left"
          >
            <Plus className="w-4 h-4 text-blue-400" />
            <div>
              <p className="font-semibold text-white">{t.dashboard.addProduct}</p>
              <p className="text-[10px] text-zinc-400">{t.common.aiGenerate}</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('fenix-subasta')}
            className="flex items-center gap-2 p-2.5 bg-[#161a1d] hover:bg-[#2271b1] hover:text-white rounded-lg transition text-zinc-300 text-left"
          >
            <Gavel className="w-4 h-4 text-amber-400" />
            <div>
              <p className="font-semibold text-white">{t.dashboard.manageAuctions}</p>
              <p className="text-[10px] text-zinc-400">Live Bids</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('fenix-inmobiliaria')}
            className="flex items-center gap-2 p-2.5 bg-[#161a1d] hover:bg-[#2271b1] hover:text-white rounded-lg transition text-zinc-300 text-left"
          >
            <Building2 className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="font-semibold text-white">{t.dashboard.manageProperties}</p>
              <p className="text-[10px] text-zinc-400">Real Estate</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('translations')}
            className="flex items-center gap-2 p-2.5 bg-[#161a1d] hover:bg-[#2271b1] hover:text-white rounded-lg transition text-zinc-300 text-left"
          >
            <Languages className="w-4 h-4 text-purple-400" />
            <div>
              <p className="font-semibold text-white">{t.dashboard.configureLangs}</p>
              <p className="text-[10px] text-zinc-400">{store.supportedLangs.join(', ').toUpperCase()}</p>
            </div>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span className="font-semibold uppercase tracking-wider">{t.dashboard.totalSales}</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
            {store.currencySymbol}{totalSales.toFixed(2)}
          </p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> {t.common.active}
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span className="font-semibold uppercase tracking-wider">{t.dashboard.activeOrders}</span>
            <ShoppingBag className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
            {orders.length}
          </p>
          <p className="text-[11px] text-amber-400 mt-1">
            {pendingOrders > 0 ? `${pendingOrders} ${t.adminBar.pendingOrdersNotice}` : t.adminBar.allClean}
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span className="font-semibold uppercase tracking-wider">{t.dashboard.totalProducts}</span>
            <Package className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
            {products.length}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1">
            {lowStockProducts.length > 0 ? (
              <span className="text-red-400 font-medium">{lowStockProducts.length} {t.adminBar.lowStockNotice}</span>
            ) : (
              'Stock OK'
            )}
          </p>
        </div>

        {/* Metric 4 */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span className="font-semibold uppercase tracking-wider">{t.dashboard.activeLicense}</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-sm font-bold text-amber-300 font-mono mt-2 truncate">
            {store.id}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1 uppercase">
            Plan {store.plan} • {t.common.tenantIsolation}
          </p>
        </div>
      </div>

      {/* Inventory Alert if Low Stock */}
      {lowStockProducts.length > 0 && (
        <div className="bg-amber-950/40 border border-amber-800/80 rounded-xl p-4 text-xs text-amber-200 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-amber-300">Alerta de Stock</h4>
            <p className="mt-0.5 text-zinc-300">
              Hay {lowStockProducts.length} producto(s) con inventario bajo (≤ 5 unidades):{' '}
              <strong>{lowStockProducts.map((p) => p.name).join(', ')}</strong>.
            </p>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="ml-auto text-xs bg-amber-500 hover:bg-amber-400 text-black font-bold px-3 py-1 rounded transition shrink-0"
          >
            {t.common.edit}
          </button>
        </div>
      )}

      {/* Two Column Layout: Recent Orders & Quick Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders (2 cols) */}
        <div className="lg:col-span-2 bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-blue-400" />
              {t.dashboard.recentOrders}
            </h3>
            <button
              onClick={() => onNavigate('orders')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
            >
              {t.dashboard.viewAll} ({orders.length}) →
            </button>
          </div>

          <div className="divide-y divide-[#2c3338]">
            {orders.length === 0 ? (
              <div className="py-8 text-center text-zinc-500 text-xs">
                {t.dashboard.noOrders}
              </div>
            ) : (
              orders.slice(0, 5).map((ord) => (
                <div key={ord.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{ord.orderNumber}</span>
                      <span className="text-zinc-400">• {ord.customerName}</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      {ord.items.length} items • {new Date(ord.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold font-mono text-white">
                      {store.currencySymbol}{ord.totalAmount.toFixed(2)}
                    </p>
                    <span
                      className={`inline-block text-[9px] uppercase px-1.5 py-0.2 rounded font-semibold ${
                        ord.status === 'completed'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : ord.status === 'processing'
                          ? 'bg-blue-950 text-blue-300 border border-blue-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick System Status Card (1 col) */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            {t.license.includedModules}
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-[#161a1d] rounded-lg border border-[#2c3338] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Tema:</span>
                <span className="font-bold text-white">{currentTheme?.name}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">Header:</span>
                <span className="text-zinc-300 capitalize">{currentTheme?.headerStyle}</span>
              </div>
            </div>

            <div className="p-3 bg-[#161a1d] rounded-lg border border-[#2c3338] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Plugins:</span>
                <span className="font-bold text-emerald-400">{activePlugins} / {plugins.length}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">AI SEO Engine:</span>
                <span className="text-emerald-300">{t.common.active}</span>
              </div>
            </div>

            <div className="p-3 bg-[#161a1d] rounded-lg border border-[#2c3338] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{t.translationsManager.activeLangs}:</span>
                <span className="font-bold text-blue-400">
                  {store.supportedLangs.join(', ').toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">{t.settings.adminLanguageTitle}:</span>
                <span className="text-zinc-300 uppercase font-semibold text-amber-300">{store.adminLanguage || 'ES'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
