import React, { useState } from 'react';
import { Store, StoreTheme } from '@/lib/types';
import {
  Building2,
  TrendingUp,
  Users,
  Server,
  Plus,
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  Database,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';

interface SuperAdminDashboardProps {
  stores: Store[];
  themes: StoreTheme[];
  onSelectStoreAndGoPadmin: (store: Store) => void;
  onSelectStoreAndGoStorefront: (store: Store) => void;
  onOpenCreateStoreModal: () => void;
}

export const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({
  stores,
  themes,
  onSelectStoreAndGoPadmin,
  onSelectStoreAndGoStorefront,
  onOpenCreateStoreModal,
}) => {
  const [filterPlan, setFilterPlan] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const mrrMap: Record<string, number> = {
    starter: 29,
    growth: 79,
    enterprise: 199,
  };

  const totalMRR = stores.reduce((acc, s) => acc + (mrrMap[s.plan] || 79), 0);
  const totalGrowth = stores.filter((s) => s.plan === 'growth').length;
  const totalEnterprise = stores.filter((s) => s.plan === 'enterprise').length;

  const filteredStores = stores.filter((s) => {
    const matchesPlan = filterPlan === 'all' || s.plan === filterPlan;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ownerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.customDomain && s.customDomain.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPlan && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner: Global SaaS Licensing & Platform Overview */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/60 text-purple-300 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              Nivel 1: Super Admin • Gestor Global de Licencias y Tenants
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
              Panel de Control Central de la Plataforma SaaS
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Supervisa todas las tiendas aprovisionadas, la facturación recurrente (MRR), el aislamiento de tenants en PostgreSQL y la salud del proceso PM2 <code className="text-zinc-200 font-mono bg-zinc-800 px-1 py-0.5 rounded">fenixcms</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenCreateStoreModal}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-zinc-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 transition transform active:scale-95 text-sm"
            >
              <Plus className="w-4 h-4 text-zinc-950 stroke-[3]" />
              Provisionar Nueva Tienda (Onboarding)
            </button>
          </div>
        </div>
      </div>

      {/* Global SaaS KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Monthly Recurring Revenue */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">MRR de Plataforma</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight font-mono">
              €{totalMRR.toLocaleString('es-ES')}
            </span>
            <span className="text-xs font-medium text-emerald-400">+18.5% este mes</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">Facturación recurrente mensual activa</p>
        </div>

        {/* Metric 2: Active Tenants */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Tiendas Aprovisionadas</span>
            <div className="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-purple-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white tracking-tight font-mono">{stores.length}</span>
            <span className="text-xs font-medium text-purple-400">100% aisladas</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">{totalEnterprise} Enterprise, {totalGrowth} Growth</p>
        </div>

        {/* Metric 3: Multi-tenant Security Engine */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Aislamiento de Datos</span>
            <div className="w-8 h-8 rounded-lg bg-blue-950/80 border border-blue-800/60 flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-xl font-bold text-emerald-400 tracking-tight">ENFORCED</span>
            <span className="text-xs font-medium text-zinc-400">storeId mandatory</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">where: &#123; storeId &#125; en cada consulta Prisma</p>
        </div>

        {/* Metric 4: PM2 & Infrastructure Engine */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Servidor VPS (PM2)</span>
            <div className="w-8 h-8 rounded-lg bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-amber-400">
              <Server className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-xl font-bold text-zinc-200 tracking-tight font-mono">fenixcms</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Online
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">Next.js 16 App Router + TS</p>
        </div>
      </div>

      {/* Tenants Table & Onboarding Management */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-5 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-purple-400" />
              Directorio de Clientes y Tiendas SaaS (Multi-Tenant)
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Cada cliente cuenta con un entorno aislado accesible bajo <code className="text-zinc-200 bg-zinc-800 px-1 py-0.5 rounded">/padmin</code> y su storefront público.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Buscar por nombre, slug, dominio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500 w-full sm:w-64"
            />
            <select
              value={filterPlan}
              onChange={(e) => setFilterPlan(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
            >
              <option value="all">Todos los Planes</option>
              <option value="starter">Plan Starter (29€/mes)</option>
              <option value="growth">Plan Growth (79€/mes)</option>
              <option value="enterprise">Plan Enterprise (199€/mes)</option>
            </select>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/60 text-zinc-400 uppercase text-[11px] font-semibold border-b border-zinc-800">
              <tr>
                <th className="px-5 py-3">Tienda / Propietario</th>
                <th className="px-5 py-3">Identificador (storeId)</th>
                <th className="px-5 py-3">Ruta & Dominio</th>
                <th className="px-5 py-3">Plan / Cuota</th>
                <th className="px-5 py-3">Tema & Idiomas</th>
                <th className="px-5 py-3 text-right">Acciones de Acceso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredStores.map((store) => {
                const theme = themes.find((t) => t.id === store.activeThemeId);
                return (
                  <tr key={store.id} className="hover:bg-zinc-800/40 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white shadow-sm"
                          style={{ backgroundColor: store.primaryColor }}
                        >
                          {store.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-white text-sm">{store.name}</p>
                          <p className="text-zinc-500 text-[11px]">{store.ownerEmail}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 font-mono text-[11px]">
                      <span className="bg-zinc-950 px-2 py-1 rounded border border-zinc-800 text-amber-300">
                        {store.id}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-0.5">
                        <p className="font-mono text-zinc-300">/store/{store.slug}</p>
                        {store.customDomain && (
                          <p className="text-[11px] text-blue-400 flex items-center gap-1 font-mono">
                            <Globe className="w-3 h-3" />
                            {store.customDomain}
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${
                          store.plan === 'enterprise'
                            ? 'bg-purple-950 text-purple-300 border border-purple-800'
                            : store.plan === 'growth'
                            ? 'bg-blue-950 text-blue-300 border border-blue-800'
                            : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                        }`}
                      >
                        {store.plan} (€{mrrMap[store.plan]}/m)
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div>
                        <p className="text-zinc-200 font-medium">{theme?.name || store.activeThemeId}</p>
                        <p className="text-zinc-500 text-[10px] uppercase">
                          Def: {store.defaultLanguage} • ({store.supportedLangs.join(', ')})
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onSelectStoreAndGoPadmin(store)}
                          className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition shadow-sm"
                          title="Entrar al panel exclusivo de este cliente"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>/padmin</span>
                        </button>

                        <button
                          onClick={() => onSelectStoreAndGoStorefront(store)}
                          className="inline-flex items-center gap-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium px-2.5 py-1.5 rounded-lg text-xs transition border border-zinc-700"
                          title="Ver tienda pública en vivo"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Global SaaS Architecture Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-orange-950/80 border border-orange-800/60 flex items-center justify-center text-orange-400">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Aislamiento por Clave Foránea</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Cada entidad secundaria (<code>Product</code>, <code>Order</code>, <code>StorePlugin</code>) cuelga directamente del modelo <code>Store</code> con clave foránea <code>storeId</code> indexada.
          </p>
        </div>

        <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-blue-950/80 border border-blue-800/60 flex items-center justify-center text-blue-400">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Multi-Dominio y Multi-Idioma</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Soporte nativo para dominios personalizados con enrutamiento dinámico por CNAME y diccionario políglota para traducciones instantáneas en tiempo de ejecución.
          </p>
        </div>

        <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Ecosistema de Plugins & Temas</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Los clientes activan y configuran extensiones como IA SEO, WhatsApp flotante, pasarelas de pago y temas adaptativos sin tocar código fuente.
          </p>
        </div>
      </div>
    </div>
  );
};
