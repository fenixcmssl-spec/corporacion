import React, { useState } from 'react';
import { Store, Product, Order, StoreTheme, StorePlugin, StoreTranslation } from '@/lib/types';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Palette,
  Boxes,
  Languages,
  Settings,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import { ProductManager } from './ProductManager';
import { OrderManager } from './OrderManager';
import { ThemeCustomizer } from './ThemeCustomizer';
import { PluginManager } from './PluginManager';
import { TranslationManager } from './TranslationManager';
import { StoreSettings } from './StoreSettings';

interface ClientAdminLayoutProps {
  store: Store;
  products: Product[];
  orders: Order[];
  themes: StoreTheme[];
  plugins: StorePlugin[];
  translations: StoreTranslation[];
  onRefreshData: () => void;
  onGoToStorefront: () => void;
}

export const ClientAdminLayout: React.FC<ClientAdminLayoutProps> = ({
  store,
  products,
  orders,
  themes,
  plugins,
  translations,
  onRefreshData,
  onGoToStorefront,
}) => {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'products' | 'orders' | 'themes' | 'plugins' | 'translations' | 'settings'
  >('dashboard');

  const totalSales = orders.reduce((acc, o) => (o.status !== 'cancelled' ? acc + o.totalAmount : acc), 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const lowStockProducts = products.filter((p) => p.stock <= 5);

  return (
    <div className="flex flex-col lg:flex-row gap-6 pb-12">
      {/* Fenix Left Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 space-y-4">
        {/* Tenant Profile Mini Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-sm"
              style={{ backgroundColor: store.primaryColor }}
            >
              {store.name.substring(0, 2).toUpperCase()}
            </div>
            <div className="truncate">
              <h2 className="text-sm font-bold text-white truncate">{store.name}</h2>
              <p className="text-[10px] text-zinc-500 font-mono">ID: {store.id}</p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
            <span className="text-[10px] bg-blue-950 text-blue-400 border border-blue-800 px-2 py-0.5 rounded font-mono uppercase">
              /padmin
            </span>
            <button
              onClick={onGoToStorefront}
              className="text-xs text-zinc-300 hover:text-emerald-400 flex items-center gap-1 font-medium transition"
            >
              <span>Ver Tienda</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 space-y-1 shadow-sm">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Escritorio</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'products'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>Productos</span>
            </div>
            <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-300">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'orders'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4" />
              <span>Pedidos</span>
            </div>
            {pendingOrders > 0 && (
              <span className="text-[10px] bg-amber-500 text-zinc-950 font-bold px-1.5 py-0.2 rounded-full">
                {pendingOrders}
              </span>
            )}
          </button>

          <div className="pt-2 pb-1 px-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Personalización
            </span>
          </div>

          <button
            onClick={() => setActiveTab('themes')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'themes'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Temas Visuales</span>
          </button>

          <button
            onClick={() => setActiveTab('plugins')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'plugins'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <div className="flex items-center gap-3">
              <Boxes className="w-4 h-4" />
              <span>Plugins</span>
            </div>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-800">
              {plugins.filter((p) => p.enabled).length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('translations')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'translations'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Multi-idioma (IA)</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === 'settings'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Ajustes & Dominio</span>
          </button>
        </nav>

        {/* Multi-tenant Isolation Security Box */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 text-xs space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Aislamiento Activo</span>
          </div>
          <p className="text-zinc-400 text-[11px] leading-relaxed">
            Todas las operaciones en este panel se firman con la cabecera:
          </p>
          <div className="bg-zinc-950 p-2 rounded-lg font-mono text-[10px] text-amber-300 border border-zinc-800 break-all">
            x-store-id: {store.id}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 space-y-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Store Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-950 via-zinc-900 to-zinc-900 border border-blue-900/60 rounded-2xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Panel de Administración • {store.name}
                </span>
                <h1 className="text-2xl font-bold tracking-tight text-white mt-1">
                  Resumen de Rendimiento de la Tienda
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  Revisa tus ventas, pedidos pendientes de expedición y el estado del catálogo en tiempo real.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onRefreshData}
                  className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl transition border border-zinc-700"
                  title="Actualizar datos"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={onGoToStorefront}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-600/30 transition transform active:scale-95"
                >
                  <span>Abrir Tienda Online</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick KPI Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Ventas Acumuladas</span>
                <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
                  {store.currencySymbol}{totalSales.toFixed(2)}
                </p>
                <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Tienda activa
                </p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Total Pedidos</span>
                <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">{orders.length}</p>
                <p className="text-[11px] text-zinc-400 mt-1">{pendingOrders} pendientes</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Productos en Catálogo</span>
                <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">{products.length}</p>
                <p className="text-[11px] text-zinc-400 mt-1">{lowStockProducts.length} con stock bajo</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Tema & Plugins</span>
                <p className="text-lg font-bold text-purple-400 tracking-tight mt-2 truncate">
                  {themes.find((t) => t.id === store.activeThemeId)?.name || 'Modern'}
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">{plugins.filter((p) => p.enabled).length} plugins activos</p>
              </div>
            </div>

            {/* Low Stock Warning if any */}
            {lowStockProducts.length > 0 && (
              <div className="bg-amber-950/40 border border-amber-800/60 rounded-2xl p-4 text-xs text-amber-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-300">Alerta de Inventario</h4>
                  <p className="mt-0.5 text-zinc-300">
                    Hay {lowStockProducts.length} producto(s) con 5 o menos unidades en inventario (
                    {lowStockProducts.map((p) => p.name).join(', ')}).
                  </p>
                </div>
              </div>
            )}

            {/* Recent Orders Overview */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Últimos Pedidos Registrados
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
                >
                  Ver todos los pedidos →
                </button>
              </div>

              <div className="divide-y divide-zinc-800">
                {orders.slice(0, 4).map((ord) => (
                  <div key={ord.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white">{ord.orderNumber} • {ord.customerName}</p>
                      <p className="text-[11px] text-zinc-500">
                        {ord.items.length} artículos • {new Date(ord.createdAt).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-mono text-white">
                        {store.currencySymbol}{ord.totalAmount.toFixed(2)}
                      </p>
                      <span className="text-[10px] text-zinc-400 uppercase">{ord.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <ProductManager store={store} products={products} onRefresh={onRefreshData} />
        )}

        {activeTab === 'orders' && (
          <OrderManager store={store} orders={orders} onRefresh={onRefreshData} />
        )}

        {activeTab === 'themes' && (
          <ThemeCustomizer store={store} themes={themes} onRefresh={onRefreshData} />
        )}

        {activeTab === 'plugins' && (
          <PluginManager store={store} plugins={plugins} onRefresh={onRefreshData} />
        )}

        {activeTab === 'translations' && (
          <TranslationManager
            store={store}
            products={products}
            translations={translations}
            onRefresh={onRefreshData}
          />
        )}

        {activeTab === 'settings' && (
          <StoreSettings store={store} onRefresh={onRefreshData} />
        )}
      </main>
    </div>
  );
};
