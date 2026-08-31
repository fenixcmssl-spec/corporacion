import React, { useState } from 'react';
import { Store } from '@/lib/types';
import { getI18n, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/lib/i18n';
import { Settings, Globe, DollarSign, Percent, Truck, Phone, Sparkles, CheckCircle2, ShieldCheck, Languages } from 'lucide-react';

interface StoreSettingsProps {
  store: Store;
  onRefresh: () => void;
  onChangeAdminLanguage?: (lang: SupportedLanguage) => void;
}

export const StoreSettings: React.FC<StoreSettingsProps> = ({ store, onRefresh, onChangeAdminLanguage }) => {
  const t = getI18n(store.adminLanguage);

  const [name, setName] = useState(store.name);
  const [description, setDescription] = useState(store.description || '');
  const [adminLanguage, setAdminLanguage] = useState<SupportedLanguage>((store.adminLanguage as SupportedLanguage) || 'es');
  const [customDomain, setCustomDomain] = useState(store.customDomain || '');
  const [currency, setCurrency] = useState(store.currency);
  const [currencySymbol, setCurrencySymbol] = useState(store.currencySymbol);
  const [taxRatePercent, setTaxRatePercent] = useState(store.taxRatePercent.toString());
  const [shippingCost, setShippingCost] = useState(store.shippingCost.toString());
  const [freeShippingMin, setFreeShippingMin] = useState(store.freeShippingMin.toString());
  const [whatsappNumber, setWhatsappNumber] = useState(store.whatsappNumber || '');
  const [seoTitle, setSeoTitle] = useState(store.seoTitle || '');
  const [seoDescription, setSeoDescription] = useState(store.seoDescription || '');

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleCurrencyChange = (curr: string) => {
    setCurrency(curr);
    if (curr === 'USD') setCurrencySymbol('$');
    else if (curr === 'GBP') setCurrencySymbol('£');
    else if (curr === 'JPY') setCurrencySymbol('¥');
    else setCurrencySymbol('€');
  };

  const handleSave = async (e: React.FormEvent) => {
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
          name,
          description,
          adminLanguage,
          customDomain: customDomain.trim() || undefined,
          currency,
          currencySymbol,
          taxRatePercent: parseFloat(taxRatePercent) || 0,
          shippingCost: parseFloat(shippingCost) || 0,
          freeShippingMin: parseFloat(freeShippingMin) || 0,
          whatsappNumber,
          seoTitle,
          seoDescription,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al guardar ajustes.');
      }

      if (onChangeAdminLanguage && adminLanguage !== store.adminLanguage) {
        onChangeAdminLanguage(adminLanguage);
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
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-400" />
            {t.settings.title}
          </h2>
          <p className="text-xs text-zinc-400">
            Tenant ID: <code className="text-amber-400 font-mono">{store.id}</code> • Plan: <strong className="text-zinc-200 uppercase">{store.plan}</strong>
          </p>
        </div>

        {savedSuccess && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 bg-emerald-950/80 border border-emerald-800 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
            {t.settings.saveSuccess}
          </span>
        )}
      </div>

      {/* Admin Panel Language & Store Identity */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Languages className="w-4 h-4 text-purple-400" />
          {t.settings.adminLanguageTitle}
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed">
          {t.settings.adminLanguageDesc}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = adminLanguage === lang.code;
            return (
              <button
                type="button"
                key={lang.code}
                onClick={() => setAdminLanguage(lang.code)}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center transition ${
                  isSelected
                    ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                <span className="text-2xl mb-1">{lang.flag}</span>
                <span className="text-xs font-bold">{lang.nativeName}</span>
                <span className="text-[10px] text-zinc-500 uppercase">{lang.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Store Identity */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          {t.settings.storeName}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.settings.storeName}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.settings.storeDesc}</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Multi-Domain Configuration */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          {t.settings.customDomain}
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Cada tenant en FenixCMS puede operar bajo su subdominio nativo y/o vincular su propio dominio CNAME corporativo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Ruta Nativa en FenixCMS</label>
            <input
              type="text"
              disabled
              value={`/store/${store.slug}`}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono text-xs rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.settings.customDomain} (DNS CNAME)</label>
            <input
              type="text"
              placeholder="tienda.tumarca.com"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {customDomain && (
          <div className="bg-blue-950/40 border border-blue-800/40 rounded-xl p-3 text-xs text-blue-300 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              Configuración DNS requerida: Añade un registro CNAME con nombre <strong>{customDomain}</strong> apuntando a <code className="text-zinc-200 font-mono">edge.fenixcms.com</code> con certificado SSL automático Let&apos;s Encrypt.
            </span>
          </div>
        )}
      </div>

      {/* Taxes & Shipping & Currency */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          {t.settings.currency} & {t.settings.shippingCost}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.settings.currency}</label>
            <select
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 font-mono"
            >
              <option value="EUR">EUR (€) Euro</option>
              <option value="USD">USD ($) US Dollar</option>
              <option value="GBP">GBP (£) Pound</option>
              <option value="JPY">JPY (¥) Yen</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.settings.taxRate} (%)</label>
            <input
              type="number"
              step="0.1"
              value={taxRatePercent}
              onChange={(e) => setTaxRatePercent(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              {t.settings.shippingCost} ({currencySymbol})
            </label>
            <input
              type="number"
              step="0.01"
              value={shippingCost}
              onChange={(e) => setShippingCost(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              {t.settings.freeShippingMin} ({currencySymbol})
            </label>
            <input
              type="number"
              step="1"
              value={freeShippingMin}
              onChange={(e) => setFreeShippingMin(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* SEO & WhatsApp */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          SEO & WhatsApp
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Meta Title</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">WhatsApp</label>
            <input
              type="text"
              placeholder="+34600112233"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1">Meta Description</label>
          <textarea
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-600/30 transition transform active:scale-95 disabled:opacity-50"
        >
          {isSaving ? '...' : t.settings.saveButton}
        </button>
      </div>
    </form>
  );
};
