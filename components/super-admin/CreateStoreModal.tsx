import React, { useState } from 'react';
import { Store, StoreTheme } from '@/lib/types';
import { X, Building2, Globe, Sparkles, Check, AlertCircle } from 'lucide-react';

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  themes: StoreTheme[];
  onStoreCreated: (newStore: Store) => void;
}

export const CreateStoreModal: React.FC<CreateStoreModalProps> = ({
  isOpen,
  onClose,
  themes,
  onStoreCreated,
}) => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [plan, setPlan] = useState<'starter' | 'growth' | 'enterprise'>('growth');
  const [currency, setCurrency] = useState('EUR');
  const [defaultLanguage, setDefaultLanguage] = useState('es');
  const [activeThemeId, setActiveThemeId] = useState('modern-minimal');
  const [primaryColor, setPrimaryColor] = useState('#2563eb');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    // Auto-generate clean slug
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(generatedSlug);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !slug.trim() || !ownerEmail.trim()) {
      setError('Por favor complete los campos requeridos (Nombre, Slug, Correo).');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/stores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim(),
          ownerEmail: ownerEmail.trim(),
          customDomain: customDomain.trim() || undefined,
          plan,
          currency,
          defaultLanguage,
          activeThemeId,
          primaryColor,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Error al provisionar tienda.');
      }

      onStoreCreated(data.data);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Provisionar Nueva Tienda (Onboarding)</h2>
              <p className="text-xs text-zinc-400">Crea un espacio tenant con aislamiento lógico y catálogo inicial.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-200 p-1 rounded-lg hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="bg-red-950/70 border border-red-800/80 rounded-xl p-3 text-xs text-red-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Store Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Nombre de la Tienda *
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Casa Bella Decor"
                value={name}
                onChange={handleNameChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Slug Identificador * (Ruta URL)
              </label>
              <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus-within:border-orange-500">
                <span className="text-zinc-500 text-xs">/store/</span>
                <input
                  type="text"
                  required
                  placeholder="casa-bella"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="w-full bg-transparent text-zinc-100 focus:outline-none font-mono text-xs pl-1"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Email del Propietario / Cliente *
              </label>
              <input
                type="email"
                required
                placeholder="cliente@marca.com"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Dominio Personalizado (Opcional)
              </label>
              <input
                type="text"
                placeholder="tienda.tumarca.com"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-orange-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* Plan & Currency & Language */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-800/80">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Plan de Licencia SaaS
              </label>
              <select
                value={plan}
                onChange={(e: any) => setPlan(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-orange-500"
              >
                <option value="starter">Starter (29€/mes)</option>
                <option value="growth">Growth (79€/mes) - Recomendado</option>
                <option value="enterprise">Enterprise (199€/mes)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Moneda Base
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-orange-500 font-mono"
              >
                <option value="EUR">EUR (€) - Europa</option>
                <option value="USD">USD ($) - Internacional</option>
                <option value="GBP">GBP (£) - Reino Unido</option>
                <option value="MXN">MXN ($) - México</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Idioma Principal
              </label>
              <select
                value={defaultLanguage}
                onChange={(e) => setDefaultLanguage(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-orange-500"
              >
                <option value="es">Español (ES)</option>
                <option value="en">English (EN)</option>
                <option value="it">Italiano (IT)</option>
                <option value="fr">Français (FR)</option>
                <option value="de">Deutsch (DE)</option>
              </select>
            </div>
          </div>

          {/* Theme Selection */}
          <div className="pt-2 border-t border-zinc-800/80">
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              Tema Visual Inicial de la Tienda
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {themes.map((th) => {
                const isSelected = activeThemeId === th.id;
                return (
                  <div
                    key={th.id}
                    onClick={() => setActiveThemeId(th.id)}
                    className={`cursor-pointer rounded-xl p-3 border transition text-left relative ${
                      isSelected
                        ? 'bg-zinc-800 border-orange-500 ring-2 ring-orange-500/30'
                        : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div
                      className="w-full h-12 rounded-lg mb-2 flex items-center justify-center font-bold text-xs"
                      style={{
                        backgroundColor: th.palette.background,
                        color: th.palette.text,
                        border: `1px solid ${th.palette.secondary}40`,
                      }}
                    >
                      <span style={{ color: th.palette.primary }}>Aa</span>
                    </div>
                    <p className="text-xs font-semibold text-white truncate">{th.name.split('(')[0]}</p>
                    <p className="text-[10px] text-zinc-400 capitalize">{th.cardStyle}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Color de Acento de Marca
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-10 h-10 rounded-lg bg-transparent border border-zinc-800 cursor-pointer"
              />
              <span className="font-mono text-xs text-zinc-300 uppercase">{primaryColor}</span>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-zinc-950 font-bold rounded-xl text-xs shadow-lg shadow-orange-500/20 transition transform active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Aprovisionando...' : 'Crear y Lanzar Tienda'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
