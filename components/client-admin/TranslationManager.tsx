import React, { useState } from 'react';
import { Store, Product, StoreTranslation } from '@/lib/types';
import { getI18n, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/lib/i18n';
import { Globe, Sparkles, Check, RefreshCw, Languages, Save, CheckCircle2 } from 'lucide-react';

interface TranslationManagerProps {
  store: Store;
  products: Product[];
  translations: StoreTranslation[];
  onRefresh: () => void;
}

export const TranslationManager: React.FC<TranslationManagerProps> = ({
  store,
  products,
  translations,
  onRefresh,
}) => {
  const t = getI18n(store.adminLanguage);
  const [selectedLang, setSelectedLang] = useState<string>(
    store.supportedLangs.find((l) => l !== (store.defaultLanguage || 'es')) || 'en'
  );
  const [translatingId, setTranslatingId] = useState<string | null>(null);
  const [customTranslations, setCustomTranslations] = useState<Record<string, string>>({});
  const [savedSuccess, setSavedSuccess] = useState(false);

  const getTranslationValue = (productId: string, field: string) => {
    const key = `${productId}_${selectedLang}_${field}`;
    if (customTranslations[key] !== undefined) {
      return customTranslations[key];
    }
    const existing = translations.find(
      (t) => t.entityId === productId && t.lang === selectedLang && t.field === field
    );
    return existing ? existing.translatedText : '';
  };

  const handleTextChange = (productId: string, field: string, value: string) => {
    const key = `${productId}_${selectedLang}_${field}`;
    setCustomTranslations((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleAiTranslateSingle = async (prod: Product) => {
    try {
      setTranslatingId(prod.id);
      const res = await fetch('/api/padmin/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Mandatory tenant header
        },
        body: JSON.stringify({
          action: 'translate',
          productName: prod.name,
          currentText: prod.description,
          targetLang: selectedLang,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al traducir');

      const trTitle = data.translatedTitle || `[${selectedLang.toUpperCase()}] ${prod.name}`;
      const trDesc = data.translatedText || prod.description;

      // Save to database immediately
      await fetch('/api/padmin/translations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id,
        },
        body: JSON.stringify({
          entityType: 'product',
          entityId: prod.id,
          lang: selectedLang,
          field: 'name',
          translatedText: trTitle,
        }),
      });

      await fetch('/api/padmin/translations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id,
        },
        body: JSON.stringify({
          entityType: 'product',
          entityId: prod.id,
          lang: selectedLang,
          field: 'description',
          translatedText: trDesc,
        }),
      });

      setCustomTranslations((prev) => ({
        ...prev,
        [`${prod.id}_${selectedLang}_name`]: trTitle,
        [`${prod.id}_${selectedLang}_description`]: trDesc,
      }));

      onRefresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setTranslatingId(null);
    }
  };

  const handleSaveAll = async () => {
    try {
      for (const key of Object.keys(customTranslations)) {
        const [entityId, lang, field] = key.split('_');
        const translatedText = customTranslations[key];

        await fetch('/api/padmin/translations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-store-id': store.id,
          },
          body: JSON.stringify({
            entityType: 'product',
            entityId,
            lang,
            field,
            translatedText,
          }),
        });
      }

      setSavedSuccess(true);
      onRefresh();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const selectedLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Languages className="w-5 h-5 text-cyan-400" />
            {t.translationsManager.title}
          </h2>
          <p className="text-xs text-zinc-400">
            {t.translationsManager.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            {store.supportedLangs.map((langCode) => {
              const langInfo = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
              return (
                <button
                  key={langCode}
                  onClick={() => setSelectedLang(langCode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition flex items-center gap-1.5 ${
                    selectedLang === langCode
                      ? 'bg-cyan-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span>{langInfo?.flag || '🌐'}</span>
                  <span>{langCode}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            {t.translationsManager.saveAll}
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-950/70 border border-emerald-800 text-emerald-300 text-xs p-3 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {t.translationsManager.successSave} ({selectedLangObj.nativeName})
        </div>
      )}

      {/* Translations Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-zinc-800 bg-zinc-950/60 flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-300 flex items-center gap-2">
            <span>{t.translationsManager.translatingTo}:</span>
            <span className="text-cyan-400 font-semibold">{selectedLangObj.flag} {selectedLangObj.nativeName} ({selectedLang.toUpperCase()})</span>
          </span>
          <span className="text-xs text-zinc-500">{products.length} {t.dashboard.totalProducts}</span>
        </div>

        <div className="divide-y divide-zinc-800">
          {products.map((prod) => {
            const currentTitleTr = getTranslationValue(prod.id, 'name') || prod.name;
            const currentDescTr = getTranslationValue(prod.id, 'description') || prod.description;
            const isTranslating = translatingId === prod.id;

            return (
              <div key={prod.id} className="p-5 hover:bg-zinc-850/40 transition space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="w-12 h-12 rounded-lg object-cover bg-zinc-950 border border-zinc-800"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-white">{prod.name}</h3>
                      <p className="text-[11px] text-zinc-500 font-mono">Original: {prod.sku} • {store.currencySymbol}{prod.price}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isTranslating}
                    onClick={() => handleAiTranslateSingle(prod)}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm transition disabled:opacity-50"
                  >
                    {isTranslating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        {t.translationsManager.autoTranslateBtn}...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        {t.translationsManager.autoTranslateBtn}
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                      {t.translationsManager.translatedName} ({selectedLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={currentTitleTr}
                      onChange={(e) => handleTextChange(prod.id, 'name', e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                      {t.translationsManager.translatedDesc} ({selectedLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={currentDescTr}
                      onChange={(e) => handleTextChange(prod.id, 'description', e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-500 leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
