import React, { useState } from 'react';
import { Store, StorePlugin } from '@/lib/types';
import {
  Boxes,
  Sparkles,
  MessageCircle,
  CreditCard,
  Activity,
  Globe,
  Star,
  Tag,
  Check,
  Settings,
  X,
  CheckCircle2,
  Sliders,
  ShieldCheck
} from 'lucide-react';

interface PluginManagerProps {
  store: Store;
  plugins: StorePlugin[];
  onRefresh: () => void;
}

export const PluginManager: React.FC<PluginManagerProps> = ({ store, plugins, onRefresh }) => {
  const [selectedPlugin, setSelectedPlugin] = useState<StorePlugin | null>(null);
  const [pluginConfig, setPluginConfig] = useState<Record<string, any>>({});
  const [isUpdating, setIsUpdating] = useState(false);

  const getPluginIcon = (key: StorePlugin['pluginKey']) => {
    switch (key) {
      case 'ai_seo':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'whatsapp_chat':
        return <MessageCircle className="w-5 h-5 text-emerald-400" />;
      case 'stripe_gateway':
        return <CreditCard className="w-5 h-5 text-blue-400" />;
      case 'pixel_tracker':
        return <Activity className="w-5 h-5 text-purple-400" />;
      case 'multilingual':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'reviews':
        return <Star className="w-5 h-5 text-yellow-400" />;
      case 'coupons':
        return <Tag className="w-5 h-5 text-orange-400" />;
    }
  };

  const handleTogglePlugin = async (pluginKey: StorePlugin['pluginKey'], enabled: boolean, currentConfig?: Record<string, any>) => {
    try {
      setIsUpdating(true);
      const res = await fetch('/api/padmin/plugins', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Strict tenant header
        },
        body: JSON.stringify({
          pluginKey,
          enabled,
          config: currentConfig || {},
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al actualizar plugin.');
      }

      onRefresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const openConfigDrawer = (plugin: StorePlugin) => {
    setSelectedPlugin(plugin);
    setPluginConfig({ ...plugin.config });
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlugin) return;

    try {
      setIsUpdating(true);
      const res = await fetch('/api/padmin/plugins', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Strict tenant header
        },
        body: JSON.stringify({
          pluginKey: selectedPlugin.pluginKey,
          enabled: selectedPlugin.enabled,
          config: pluginConfig,
        }),
      });

      if (!res.ok) throw new Error('Error al guardar configuración.');

      setSelectedPlugin(null);
      onRefresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Boxes className="w-5 h-5 text-blue-400" />
            Ecosistema de Plugins & Extensiones para WooCommerce
          </h2>
          <p className="text-xs text-zinc-400">
            Amplía la potencia de tu tienda con integración directa de IA, pagos, multi-idioma y canales de venta.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{plugins.filter((p) => p.enabled).length} de {plugins.length} activos</span>
        </div>
      </div>

      {/* Plugins Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plugins.map((plugin) => (
          <div
            key={plugin.id}
            className={`bg-zinc-900 border rounded-2xl p-5 transition flex flex-col justify-between ${
              plugin.enabled
                ? 'border-zinc-700 shadow-md'
                : 'border-zinc-800/80 opacity-80 hover:opacity-100'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  {getPluginIcon(plugin.pluginKey)}
                </div>

                {/* Toggle switch */}
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleTogglePlugin(plugin.pluginKey, !plugin.enabled, plugin.config)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    plugin.enabled ? 'bg-blue-600' : 'bg-zinc-800'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      plugin.enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{plugin.name}</h3>
                  <span className="text-[10px] font-mono text-zinc-500">v{plugin.version}</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{plugin.description}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
              <span className="text-[11px] font-medium bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">
                {plugin.category}
              </span>

              <button
                onClick={() => openConfigDrawer(plugin)}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 px-2.5 py-1 rounded-lg transition"
              >
                <Sliders className="w-3.5 h-3.5" />
                Configurar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Configuration Modal */}
      {selectedPlugin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
              <div className="flex items-center gap-2.5">
                {getPluginIcon(selectedPlugin.pluginKey)}
                <div>
                  <h3 className="text-base font-bold text-white">{selectedPlugin.name}</h3>
                  <p className="text-xs text-zinc-400">Configuración personalizada para tu tienda</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPlugin(null)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveConfig} className="p-6 space-y-4">
              {/* WhatsApp Config fields */}
              {selectedPlugin.pluginKey === 'whatsapp_chat' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Número de WhatsApp (con prefijo país)
                    </label>
                    <input
                      type="text"
                      placeholder="+34600112233"
                      value={pluginConfig.phone || ''}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, phone: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Mensaje de Saludo Automático
                    </label>
                    <input
                      type="text"
                      value={pluginConfig.greetingMessage || ''}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, greetingMessage: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </>
              )}

              {/* AI SEO Config fields */}
              {selectedPlugin.pluginKey === 'ai_seo' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Modelo Gemini Asignado
                    </label>
                    <input
                      type="text"
                      disabled
                      value="gemini-3.7-flash (Optimizador Automático)"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-400 font-mono"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="autoGen"
                      checked={pluginConfig.autoGenerateMeta ?? true}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, autoGenerateMeta: e.target.checked })}
                      className="rounded bg-zinc-950 border-zinc-800 text-blue-600 focus:ring-0"
                    />
                    <label htmlFor="autoGen" className="text-xs text-zinc-300">
                      Auto-generar etiquetas Schema JSON-LD y OpenGraph en cada producto
                    </label>
                  </div>
                </>
              )}

              {/* Coupons Config fields */}
              {selectedPlugin.pluginKey === 'coupons' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Código de Cupón Activo
                    </label>
                    <input
                      type="text"
                      value={pluginConfig.activeCode || 'FENIX10'}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, activeCode: e.target.value.toUpperCase() })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 uppercase font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                      Porcentaje de Descuento (%)
                    </label>
                    <input
                      type="number"
                      value={pluginConfig.discountPercent || 10}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, discountPercent: parseInt(e.target.value, 10) || 0 })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 font-mono"
                    />
                  </div>
                </>
              )}

              {/* Stripe Gateway Config */}
              {selectedPlugin.pluginKey === 'stripe_gateway' && (
                <>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="sandbox"
                      checked={pluginConfig.sandboxMode ?? true}
                      onChange={(e) => setPluginConfig({ ...pluginConfig, sandboxMode: e.target.checked })}
                      className="rounded bg-zinc-950 border-zinc-800 text-blue-600 focus:ring-0"
                    />
                    <label htmlFor="sandbox" className="text-xs text-zinc-300">
                      Modo Sandbox / Pruebas Activo (Simulación segura)
                    </label>
                  </div>
                </>
              )}

              {/* General JSON config fallback for other plugins */}
              {!['whatsapp_chat', 'ai_seo', 'coupons', 'stripe_gateway'].includes(selectedPlugin.pluginKey) && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Parámetros de Integración
                  </label>
                  <p className="text-xs text-zinc-400">
                    Este plugin opera de forma automática en el storefront de tu tienda.
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlugin(null)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-600/30 transition transform active:scale-95 disabled:opacity-50"
                >
                  Guardar Configuración
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
