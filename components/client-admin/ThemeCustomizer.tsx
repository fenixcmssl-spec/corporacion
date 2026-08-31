import React, { useState } from 'react';
import { Store, StoreTheme } from '@/lib/types';
import { Palette, Check, Sparkles, Layout, Eye, RefreshCw, CheckCircle2 } from 'lucide-react';

interface ThemeCustomizerProps {
  store: Store;
  themes: StoreTheme[];
  onRefresh: () => void;
}

export const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({ store, themes, onRefresh }) => {
  const [selectedThemeId, setSelectedThemeId] = useState(store.activeThemeId);
  const [primaryColor, setPrimaryColor] = useState(store.primaryColor);
  const [bannerText, setBannerText] = useState(store.bannerText || '');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const activeTheme = themes.find((t) => t.id === selectedThemeId) || themes[0];

  const handleSaveThemeSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setSavedSuccess(false);

      const res = await fetch('/api/padmin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Mandatory tenant header
        },
        body: JSON.stringify({
          activeThemeId: selectedThemeId,
          primaryColor,
          bannerText,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al guardar tema.');
      }

      setSavedSuccess(true);
      onRefresh();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-400" />
            Personalizador de Temas Visuales
          </h2>
          <p className="text-xs text-zinc-400">
            Elige el diseño que mejor representa a tu marca. Los cambios se aplican al instante en tu tienda pública.
          </p>
        </div>

        {savedSuccess && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 bg-emerald-950/80 border border-emerald-800 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
            ¡Tema y estilos actualizados!
          </span>
        )}
      </div>

      {/* Theme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {themes.map((theme) => {
          const isSelected = selectedThemeId === theme.id;
          return (
            <div
              key={theme.id}
              onClick={() => setSelectedThemeId(theme.id)}
              className={`cursor-pointer rounded-2xl border transition overflow-hidden text-left flex flex-col justify-between ${
                isSelected
                  ? 'bg-zinc-900 border-purple-500 ring-2 ring-purple-500/40 shadow-xl'
                  : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
              }`}
            >
              {/* Preview Canvas */}
              <div
                className="p-4 h-36 flex flex-col justify-between relative overflow-hidden transition"
                style={{
                  backgroundColor: theme.palette.background,
                  color: theme.palette.text,
                }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: theme.palette.surface, color: theme.palette.text }}
                  >
                    Logo Tienda
                  </div>
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: theme.palette.primary }}
                  ></div>
                </div>

                <div className="space-y-1.5">
                  <div
                    className="h-2 w-3/4 rounded"
                    style={{ backgroundColor: theme.palette.primary }}
                  ></div>
                  <div
                    className="h-2 w-1/2 rounded"
                    style={{ backgroundColor: `${theme.palette.secondary}50` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
                  <span>Card: {theme.cardStyle}</span>
                  <span>{theme.fontFamily}</span>
                </div>
              </div>

              {/* Theme Meta Info */}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">{theme.name}</h3>
                    {isSelected && (
                      <span className="bg-purple-950 text-purple-300 border border-purple-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                        Activo
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{theme.description}</p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                  <span>Encabezado: {theme.headerStyle}</span>
                  <div className="flex gap-1">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: theme.palette.primary }}
                    ></span>
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: theme.palette.surface }}
                    ></span>
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: theme.palette.background }}
                    ></span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Customizer Form */}
      <form onSubmit={handleSaveThemeSettings} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Layout className="w-4 h-4 text-purple-400" />
          Ajustes Rápidos de la Identidad Visual
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Color Principal de Botones y Acentos
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-12 h-10 rounded-lg bg-transparent border border-zinc-800 cursor-pointer"
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 uppercase"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Texto del Banner Promocional Superior
            </label>
            <input
              type="text"
              value={bannerText}
              onChange={(e) => setBannerText(e.target.value)}
              placeholder="Ej. 🔥 Envíos gratis en pedidos superiores a 50€"
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl text-xs shadow-lg shadow-purple-600/30 transition transform active:scale-95 disabled:opacity-50"
          >
            {isSaving ? 'Guardando...' : 'Aplicar y Guardar Tema'}
          </button>
        </div>
      </form>
    </div>
  );
};
