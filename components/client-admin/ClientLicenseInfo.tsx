'use client';

import React, { useState, useEffect } from 'react';
import { Store, License } from '@/lib/types';
import { getI18n } from '@/lib/i18n';
import {
  KeyRound,
  ShieldCheck,
  Calendar,
  DollarSign,
  ExternalLink,
  RefreshCw,
  Copy,
  Check,
  Lock,
  Sparkles,
  BookOpen,
  ShoppingBag,
  Gavel,
  Building2,
  Megaphone,
  Globe,
  MapPin,
  Tag,
  Edit3,
  Save,
  CheckCircle2
} from 'lucide-react';

interface ClientLicenseInfoProps {
  currentStore: Store;
  onGoToSaasLanding: () => void;
}

export const ClientLicenseInfo: React.FC<ClientLicenseInfoProps> = ({ currentStore, onGoToSaasLanding }) => {
  const [license, setLicense] = useState<License | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedKey, setCopiedKey] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Editable Form Fields
  const [editForm, setEditForm] = useState({
    customerName: '',
    companyName: '',
    customerEmail: '',
    customerPhone: '',
    address: '',
    streetNumber: '',
    postalCode: '',
    province: '',
    country: '',
    domainOption1: '',
    domainOption2: '',
    domainOption3: '',
  });

  const t = getI18n(currentStore.adminLanguage);

  const fetchLicense = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/padmin/license', {
        headers: {
          'x-store-id': currentStore.id,
        },
      });
      const data = await res.json();
      if (data.success && data.data) {
        setLicense(data.data);
        setEditForm({
          customerName: data.data.customerName || currentStore.name || '',
          companyName: data.data.companyName || '',
          customerEmail: data.data.customerEmail || '',
          customerPhone: data.data.customerPhone || '',
          address: data.data.address || '',
          streetNumber: data.data.streetNumber || '',
          postalCode: data.data.postalCode || '',
          province: data.data.province || '',
          country: data.data.country || 'España (ES)',
          domainOption1: data.data.domainOption1 || currentStore.customDomain || '',
          domainOption2: data.data.domainOption2 || '',
          domainOption3: data.data.domainOption3 || '',
        });
      }
    } catch (e) {
      // ignore
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLicense();
  }, [currentStore.id]);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleSaveLicenseData = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      const res = await fetch('/api/padmin/license', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': currentStore.id,
        },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (data.success) {
        setLicense(data.data);
        setIsEditing(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (e) {
      // error
    } finally {
      setIsSaving(false);
    }
  };

  const licenseKey = license?.licenseKey || currentStore.licenseKey || `FX-${currentStore.plan.toUpperCase()}-AUTOGEN`;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-[#1e1e1e] p-5 rounded-xl border border-[#2c3338] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-amber-400" />
              {t.license.title}
            </h1>
            <span className="text-[11px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
              {currentStore.licenseStatus || t.license.activeStatus}
            </span>
          </div>
          <p className="text-xs text-[#a7aaad] mt-0.5">
            {t.license.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-3.5 py-2 bg-[#2c3338] hover:bg-[#3c434a] text-zinc-200 hover:text-white text-xs font-semibold rounded-lg border border-[#3e464f] transition flex items-center gap-1.5"
          >
            <Edit3 className="w-4 h-4 text-amber-400" />
            <span>{isEditing ? 'Cancelar Edición' : t.license.editLicenseDetails}</span>
          </button>

          <button
            onClick={onGoToSaasLanding}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-extrabold text-xs rounded-lg shadow transition flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.license.upgradeBtn}</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 bg-emerald-950/80 border border-emerald-700 rounded-xl text-xs text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>¡Datos de la licencia Fenix y dominios actualizados correctamente!</span>
        </div>
      )}

      {/* Edit Form Card (if active) */}
      {isEditing && (
        <form onSubmit={handleSaveLicenseData} className="bg-[#1e1e1e] border border-orange-500/50 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-orange-400" />
              {t.license.editLicenseDetails}
            </h3>
            <span className="text-[11px] text-zinc-400">Actualiza los datos oficiales de facturación y los 3 dominios de tu cuenta</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.customerNameLabel} *</label>
              <input
                type="text"
                required
                value={editForm.customerName}
                onChange={(e) => setEditForm({ ...editForm, customerName: e.target.value })}
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.companyLabel}</label>
              <input
                type="text"
                value={editForm.companyName}
                onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })}
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">Email del Propietario</label>
              <input
                type="email"
                value={editForm.customerEmail}
                onChange={(e) => setEditForm({ ...editForm, customerEmail: e.target.value })}
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.addressLabel}</label>
              <input
                type="text"
                value={editForm.address}
                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                placeholder="Calle / Avenida..."
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.numberLabel}</label>
              <input
                type="text"
                value={editForm.streetNumber}
                onChange={(e) => setEditForm({ ...editForm, streetNumber: e.target.value })}
                placeholder="Nº 28, Piso 4"
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.postalCodeLabel}</label>
              <input
                type="text"
                value={editForm.postalCode}
                onChange={(e) => setEditForm({ ...editForm, postalCode: e.target.value })}
                placeholder="28013"
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.provinceLabel}</label>
              <input
                type="text"
                value={editForm.province}
                onChange={(e) => setEditForm({ ...editForm, province: e.target.value })}
                placeholder="Madrid"
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-semibold mb-1">{t.license.countryLabel}</label>
              <input
                type="text"
                value={editForm.country}
                onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
                placeholder="España (ES)"
                className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* 3 Domain Fields */}
            <div className="sm:col-span-3 pt-2 border-t border-[#2c3338]">
              <label className="block text-amber-400 font-bold mb-1">{t.license.domainOptionsTitle}</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-[11px] text-zinc-400 block mb-1">{t.license.domainOption1Label}</span>
                  <input
                    type="text"
                    value={editForm.domainOption1}
                    onChange={(e) => setEditForm({ ...editForm, domainOption1: e.target.value })}
                    placeholder={t.license.domainOptionPlaceholder}
                    className="w-full bg-[#141414] border border-emerald-600/60 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 block mb-1">{t.license.domainOption2Label}</span>
                  <input
                    type="text"
                    value={editForm.domainOption2}
                    onChange={(e) => setEditForm({ ...editForm, domainOption2: e.target.value })}
                    placeholder={t.license.domainOptionPlaceholder}
                    className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 block mb-1">{t.license.domainOption3Label}</span>
                  <input
                    type="text"
                    value={editForm.domainOption3}
                    onChange={(e) => setEditForm({ ...editForm, domainOption3: e.target.value })}
                    placeholder={t.license.domainOptionPlaceholder}
                    className="w-full bg-[#141414] border border-[#333d47] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1.5 bg-[#2c3338] text-zinc-300 hover:text-white rounded-lg text-xs font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-black font-extrabold rounded-lg text-xs flex items-center gap-1.5 transition"
            >
              {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>{t.license.saveChanges}</span>
            </button>
          </div>
        </form>
      )}

      {/* Main License Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Certificate & Key */}
        <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-[#2c3338] pb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {t.license.certificate}
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#a7aaad] block mb-1">{t.license.licenseKeyLabel}:</span>
              <div className="flex items-center gap-2 bg-[#141414] p-2.5 rounded-lg border border-[#333d47]">
                <span className="font-mono font-bold text-amber-300 text-xs flex-1 tracking-wider break-all">
                  {licenseKey}
                </span>
                <button
                  onClick={() => handleCopy(licenseKey)}
                  className="text-zinc-400 hover:text-white px-2 py-1 bg-[#2c3338] rounded text-[11px] flex items-center gap-1 transition shrink-0"
                >
                  {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey ? t.license.copied : t.license.copy}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[#a7aaad]">{t.license.planLabel}:</span>
                <p className="font-bold text-white capitalize mt-0.5">
                  {license?.planName || currentStore.plan.toUpperCase()}
                </p>
              </div>
              <div>
                <span className="text-[#a7aaad]">{t.license.domainLabel}:</span>
                <p className="font-mono text-blue-400 font-semibold mt-0.5 truncate">
                  {currentStore.customDomain || `${currentStore.slug}.fenixcms.store`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#2c3338]">
              <div>
                <span className="text-[#a7aaad]">{t.license.expiresLabel}:</span>
                <p className="font-semibold text-zinc-200 mt-0.5">
                  {currentStore.licenseExpiresAt
                    ? new Date(currentStore.licenseExpiresAt).toLocaleDateString()
                    : '31/12/2027'}
                </p>
              </div>
              <div>
                <span className="text-[#a7aaad]">{t.license.renewalLabel}:</span>
                <p className="font-semibold text-emerald-400 mt-0.5">{t.license.autoRenew}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Titular, Empresa y Dirección Completa */}
        <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-[#2c3338] pb-3">
            <Building2 className="w-4 h-4 text-amber-400" />
            Titular y Dirección Registrada
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#a7aaad] block text-[11px]">{t.license.customerNameLabel}:</span>
              <p className="font-bold text-white text-sm">
                {license?.customerName || currentStore.name || 'Propietario Fenix'}
              </p>
              {license?.companyName && (
                <p className="text-amber-300 font-medium text-[11px] mt-0.5">
                  {license.companyName}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-[#2c3338] space-y-1.5">
              <span className="text-[#a7aaad] block text-[11px] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-red-400" /> {t.license.addressLabel}:
              </span>
              <p className="text-zinc-200 font-medium">
                {license?.address || 'Calle Gran Vía'} {license?.streetNumber ? `, Nº ${license.streetNumber}` : ', Nº 28'}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                <span>CP: <strong className="text-zinc-200 font-mono">{license?.postalCode || '28013'}</strong></span>
                <span>Provincia: <strong className="text-zinc-200">{license?.province || 'Madrid'}</strong></span>
                <span>País: <strong className="text-zinc-200">{license?.country || 'España (ES)'}</strong></span>
              </div>
            </div>

            {license?.customerPhone && (
              <div className="pt-2 border-t border-[#2c3338] text-[11px]">
                <span className="text-[#a7aaad]">Teléfono / WhatsApp:</span>
                <span className="text-zinc-200 font-mono ml-1.5">{license.customerPhone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Card 3: 3 Campos de Dominio Registrados */}
        <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              {t.license.domainOptionsTitle}
            </h2>
            <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded font-bold">
              1 Activo
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-lg bg-[#141414] border border-emerald-800/60">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-emerald-400">{t.license.domainOption1Label}</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-1.5 py-0.2 rounded font-bold">Oficial Activo</span>
              </div>
              <p className="font-mono text-white font-bold mt-1 text-xs truncate">
                {license?.domainOption1 || currentStore.customDomain || `${currentStore.slug}.fenixcms.store`}
              </p>
            </div>

            <div className="p-2.5 rounded-lg bg-[#141414] border border-[#2c3338]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-semibold text-zinc-400">{t.license.domainOption2Label}</span>
                <span className="text-[10px] text-zinc-500">Alternativa 1</span>
              </div>
              <p className="font-mono text-zinc-300 mt-1 text-xs truncate">
                {license?.domainOption2 || `${currentStore.slug}.es`}
              </p>
            </div>

            <div className="p-2.5 rounded-lg bg-[#141414] border border-[#2c3338]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-semibold text-zinc-400">{t.license.domainOption3Label}</span>
                <span className="text-[10px] text-zinc-500">Alternativa 2</span>
              </div>
              <p className="font-mono text-zinc-300 mt-1 text-xs truncate">
                {license?.domainOption3 || `${currentStore.slug}.eu`}
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Precios Licencia Mensuales, Anuales y Descuento */}
        <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-[#2c3338] pb-3">
            <Tag className="w-4 h-4 text-emerald-400" />
            Tarifas de Licencia & Descuento
          </h2>

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-lg bg-[#141414] border border-[#2c3338]">
                <span className="text-[#a7aaad] block text-[10px]">{t.license.priceMonthlyLabel}</span>
                <p className="font-mono font-bold text-white text-base mt-0.5">
                  €{license?.priceMonthly || (currentStore.plan === 'growth' ? 69 : 29)}<span className="text-[10px] text-zinc-400 font-normal">/mes</span>
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-[#141414] border border-[#2c3338]">
                <span className="text-[#a7aaad] block text-[10px]">{t.license.priceYearlyLabel}</span>
                <p className="font-mono font-bold text-amber-300 text-base mt-0.5">
                  €{license?.priceYearly || (currentStore.plan === 'growth' ? 690 : 290)}<span className="text-[10px] text-zinc-400 font-normal">/año</span>
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-[#141414] border border-[#2c3338] flex items-center justify-between">
              <div>
                <span className="text-[#a7aaad] block text-[10px]">{t.license.discountLabel}:</span>
                <span className="font-bold text-emerald-400 text-sm">
                  {license?.discountPercent || 25}% DTO Aplicado
                </span>
              </div>
              <div className="text-right">
                <span className="text-[#a7aaad] block text-[10px]">{t.license.amountPaidLabel}:</span>
                <span className="font-mono font-black text-white text-sm">
                  €{license?.amountPaid || (license?.billingCycle === 'yearly' ? 517.5 : 51.75)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 5: Módulos Fenix Autorizados */}
        <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl p-5 space-y-4 lg:col-span-2 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-[#2c3338] pb-3">
              <Lock className="w-4 h-4 text-blue-400" />
              {t.license.includedModules}
            </h2>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                  {t.sidebar.fenixBlog}
                </span>
                <span className="text-emerald-400 font-bold">✓ {t.license.activeStatus}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
                  {t.sidebar.fenixEcommerce}
                </span>
                <span className="text-emerald-400 font-bold">✓ {t.license.activeStatus}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <Gavel className="w-3.5 h-3.5 text-amber-400" />
                  {t.sidebar.fenixSubasta}
                </span>
                <span className="text-emerald-400 font-bold">✓ {t.license.activeStatus}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  {t.sidebar.fenixInmobiliaria}
                </span>
                <span className="text-emerald-400 font-bold">✓ {t.license.activeStatus}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <Megaphone className="w-3.5 h-3.5 text-purple-400" />
                  {t.sidebar.fenixAnuncios}
                </span>
                <span className="text-emerald-400 font-bold">✓ {t.license.activeStatus}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#141414]">
                <span className="text-zinc-300 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-pink-400" />
                  {t.license.multilingualModule}
                </span>
                <span className="text-emerald-400 font-bold">✓ 6 Idiomas</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded-lg text-xs text-amber-200 mt-4">
            {t.license.needHelp}
          </div>
        </div>
      </div>
    </div>
  );
};
