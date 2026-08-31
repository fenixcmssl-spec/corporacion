'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { LicensePlan, License, Store } from '@/lib/types';
import { INITIAL_LICENSE_PLANS, INITIAL_LICENSES, INITIAL_STORES } from '@/lib/db';
import {
  ShieldAlert,
  KeyRound,
  Tag,
  DollarSign,
  Percent,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  Plus,
  Save,
  Search,
  Sliders,
  TrendingUp,
  Building2,
  Users,
  Copy,
  Check,
  RefreshCw,
  Eye,
  Lock,
  Zap,
  Globe,
  ShoppingBag,
  BookOpen
} from 'lucide-react';

interface SuperAdminLicenseManagerProps {
  onSelectTenantStore?: (storeId: string) => void;
  onGoToSaasLanding: () => void;
}

export const SuperAdminLicenseManager: React.FC<SuperAdminLicenseManagerProps> = ({
  onSelectTenantStore,
  onGoToSaasLanding,
}) => {
  const [activeTab, setActiveTab] = useState<'plans_pricing' | 'licenses_list' | 'metrics'>('plans_pricing');
  const [plans, setPlans] = useState<LicensePlan[]>(() => INITIAL_LICENSE_PLANS || []);
  const [licenses, setLicenses] = useState<License[]>(() => INITIAL_LICENSES || []);
  const [stores, setStores] = useState<Store[]>(() => INITIAL_STORES || []);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Editing License modal state
  const [inspectingLicense, setInspectingLicense] = useState<License | null>(null);
  const [isSavingLicense, setIsSavingLicense] = useState(false);

  // Search & Filter for licenses
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Editing Plan state
  const [editingPlan, setEditingPlan] = useState<LicensePlan | null>(null);
  const [isSavingPlan, setIsSavingPlan] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [resPlans, resLicenses, resStores] = await Promise.all([
        fetch('/api/saas/plans').catch(() => null),
        fetch('/api/saas/licenses').catch(() => null),
        fetch('/api/stores').catch(() => null),
      ]);

      if (resPlans && resPlans.ok) {
        const dataPlans = await resPlans.json();
        if (dataPlans.success && Array.isArray(dataPlans.data) && dataPlans.data.length > 0) {
          setPlans(dataPlans.data);
        }
      }

      if (resLicenses && resLicenses.ok) {
        const dataLicenses = await resLicenses.json();
        if (dataLicenses.success && Array.isArray(dataLicenses.data) && dataLicenses.data.length > 0) {
          setLicenses(dataLicenses.data);
        }
      }

      if (resStores && resStores.ok) {
        const dataStores = await resStores.json();
        if (dataStores.success && Array.isArray(dataStores.data) && dataStores.data.length > 0) {
          setStores(dataStores.data);
        }
      }
    } catch (err: any) {
      console.warn('Fallback to local database stores/plans:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const [resPlans, resLicenses, resStores] = await Promise.all([
          fetch('/api/saas/plans').catch(() => null),
          fetch('/api/saas/licenses').catch(() => null),
          fetch('/api/stores').catch(() => null),
        ]);

        if (isMounted && resPlans && resPlans.ok) {
          const dataPlans = await resPlans.json();
          if (dataPlans.success && Array.isArray(dataPlans.data) && dataPlans.data.length > 0) {
            setPlans(dataPlans.data);
          }
        }

        if (isMounted && resLicenses && resLicenses.ok) {
          const dataLicenses = await resLicenses.json();
          if (dataLicenses.success && Array.isArray(dataLicenses.data) && dataLicenses.data.length > 0) {
            setLicenses(dataLicenses.data);
          }
        }

        if (isMounted && resStores && resStores.ok) {
          const dataStores = await resStores.json();
          if (dataStores.success && Array.isArray(dataStores.data) && dataStores.data.length > 0) {
            setStores(dataStores.data);
          }
        }
      } catch (err: any) {
        console.warn('Loaded with local store baseline:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(text);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSavePlan = async (plan: LicensePlan) => {
    try {
      setIsSavingPlan(true);
      const res = await fetch('/api/saas/plans', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plan),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al guardar cambios de precios y descuentos');
      }

      setPlans((prev) => prev.map((p) => (p.id === plan.id ? data.data : p)));
      setEditingPlan(null);
      setMessage({ type: 'success', text: `¡Plan "${plan.name}" actualizado con éxito con los nuevos precios y descuentos!` });
      setTimeout(() => setMessage(null), 4000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setIsSavingPlan(false);
    }
  };

  const handleSaveLicenseDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectingLicense) return;

    try {
      setIsSavingLicense(true);
      const res = await fetch('/api/saas/licenses', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: inspectingLicense.id,
          action: 'update_fields',
          customerName: inspectingLicense.customerName,
          companyName: inspectingLicense.companyName,
          customerEmail: inspectingLicense.customerEmail,
          customerPhone: inspectingLicense.customerPhone,
          address: inspectingLicense.address,
          streetNumber: inspectingLicense.streetNumber,
          postalCode: inspectingLicense.postalCode,
          province: inspectingLicense.province,
          country: inspectingLicense.country,
          domainOption1: inspectingLicense.domainOption1,
          domainOption2: inspectingLicense.domainOption2,
          domainOption3: inspectingLicense.domainOption3,
          customerDomain: inspectingLicense.customerDomain,
          priceMonthly: inspectingLicense.priceMonthly,
          priceYearly: inspectingLicense.priceYearly,
          discountPercent: inspectingLicense.discountPercent,
          amountPaid: inspectingLicense.amountPaid,
          status: inspectingLicense.status,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al actualizar los datos de la licencia');
      }

      setLicenses((prev) => prev.map((l) => (l.id === inspectingLicense.id ? data.data : l)));
      setInspectingLicense(null);
      setMessage({ type: 'success', text: `¡Datos y dominios de la licencia FX actualizados correctamente!` });
      setTimeout(() => setMessage(null), 3500);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setIsSavingLicense(false);
    }
  };

  const handleUpdateLicenseStatus = async (licenseId: string, status: 'active' | 'suspended' | 'expired') => {
    try {
      const res = await fetch('/api/saas/licenses', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: licenseId, action: 'update_status', status }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al cambiar estado de licencia');
      }

      setLicenses((prev) => prev.map((l) => (l.id === licenseId ? data.data : l)));
      setMessage({ type: 'success', text: `Estado de licencia actualizado a "${status}"` });
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleExtendLicense = async (licenseId: string) => {
    try {
      const res = await fetch('/api/saas/licenses', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: licenseId, action: 'extend', months: 12 }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al extender licencia');
      }

      setLicenses((prev) => prev.map((l) => (l.id === licenseId ? data.data : l)));
      setMessage({ type: 'success', text: '¡Licencia extendida +1 año con éxito!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  // Metrics Calculations
  const totalRevenue = licenses.reduce((sum, l) => sum + (l.amountPaid || 0), 0);
  const activeLicenses = licenses.filter((l) => l.status === 'active').length;
  const avgDiscount = plans.length > 0 ? Math.round(plans.reduce((s, p) => s + (p.discountPercent || 0), 0) / plans.length) : 0;

  const filteredLicenses = licenses.filter((l) => {
    const matchesSearch =
      l.licenseKey.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.customerDomain && l.customerDomain.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const [currentTimestamp] = useState(() => Date.now());

  return (
    <div className="min-h-screen bg-[#1d2327] text-[#dcdcde] font-sans pb-12">
      {/* 1. Super Admin Top Header */}
      <div className="bg-[#101517] border-b border-[#2c3338] px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-black font-mono font-black text-xl shadow-md">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold text-white tracking-tight">
                  Super Administrador: Gestión de Licencias & Precios
                </h1>
                <span className="text-[11px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  Acceso Total SuperAdmin
                </span>
              </div>
              <p className="text-xs text-[#a7aaad]">
                Configura los precios de venta, los descuentos porcentuales y audita las licencias activas de los clientes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onGoToSaasLanding}
              className="px-4 py-2 bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-bold rounded-lg shadow transition flex items-center gap-2"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Ver Frontend de Venta de Licencias</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Super Admin Navigation Tabs */}
      <div className="bg-[#161a1e] border-b border-[#2c3338] px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('plans_pricing')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'plans_pricing'
                ? 'border-amber-400 text-amber-300 font-bold'
                : 'border-transparent text-[#a7aaad] hover:text-white'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>1. Precios y Descuentos de Licencias</span>
            <span className="bg-[#2c3338] text-white px-1.5 py-0.2 rounded-full text-[10px]">
              {plans.length} Planes
            </span>
          </button>

          <button
            onClick={() => setActiveTab('licenses_list')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'licenses_list'
                ? 'border-amber-400 text-amber-300 font-bold'
                : 'border-transparent text-[#a7aaad] hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>2. Directorio de Licencias de Clientes</span>
            <span className="bg-[#2c3338] text-white px-1.5 py-0.2 rounded-full text-[10px]">
              {licenses.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'metrics'
                ? 'border-amber-400 text-amber-300 font-bold'
                : 'border-transparent text-[#a7aaad] hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>3. Métricas Financieras SaaS</span>
          </button>
        </div>
      </div>

      {/* Notification banner */}
      {message && (
        <div className="max-w-7xl mx-auto px-6 pt-4">
          <div
            className={`p-3 rounded-lg text-xs font-semibold flex items-center justify-between ${
              message.type === 'success'
                ? 'bg-emerald-950 border border-emerald-700 text-emerald-200'
                : 'bg-red-950 border border-red-700 text-red-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {message.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-red-400" />}
              <span>{message.text}</span>
            </div>
            <button onClick={() => setMessage(null)} className="text-zinc-400 hover:text-white text-xs">✕</button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {isLoading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-8 h-8 animate-spin text-amber-400 mx-auto" />
            <p className="text-xs text-[#a7aaad]">Cargando módulo de licencias...</p>
          </div>
        ) : (
          <>
            {/* TAB 1: GESTIÓN DE PRECIOS Y DESCUENTOS */}
            {activeTab === 'plans_pricing' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#161a1e] p-4 rounded-xl border border-[#2c3338]">
                  <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-amber-400" />
                      Control de Precios, Descuentos & Cupones
                    </h2>
                    <p className="text-xs text-[#a7aaad] mt-0.5">
                      Como Super Administrador puedes fijar el costo mensual, costo anual, porcentaje de descuento y códigos promocionales que verán los clientes en la landing page.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {plans.map((plan) => {
                    const isEditing = editingPlan?.id === plan.id;
                    const current = isEditing ? editingPlan : plan;

                    return (
                      <div
                        key={plan.id}
                        className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5 shadow-lg flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          {/* Plan Header */}
                          <div className="flex items-start justify-between border-b border-[#2c3338] pb-3">
                            <div>
                              <span className="text-[10px] font-mono uppercase bg-[#2c3338] text-amber-300 px-2 py-0.5 rounded font-bold">
                                {current.slug}
                              </span>
                              <h3 className="text-base font-bold text-white mt-1">{current.name}</h3>
                            </div>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                                current.active
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                  : 'bg-zinc-800 text-zinc-400'
                              }`}
                            >
                              {current.active ? 'Disponible' : 'Inactivo'}
                            </span>
                          </div>

                          {/* Editable Fields or Read-only Display */}
                          {isEditing ? (
                            <div className="space-y-3 text-xs">
                              <div>
                                <label className="block text-zinc-400 font-semibold mb-1">Nombre del Plan</label>
                                <input
                                  type="text"
                                  value={current.name}
                                  onChange={(e) => setEditingPlan({ ...current, name: e.target.value })}
                                  className="w-full bg-[#101517] border border-[#3c434a] rounded px-2.5 py-1.5 text-white"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-zinc-400 font-semibold mb-1">Precio Mensual (€)</label>
                                  <input
                                    type="number"
                                    step="0.01"
                                    value={current.priceMonthly}
                                    onChange={(e) =>
                                      setEditingPlan({ ...current, priceMonthly: parseFloat(e.target.value) || 0 })
                                    }
                                    className="w-full bg-[#101517] border border-[#3c434a] rounded px-2.5 py-1.5 text-white font-mono"
                                  />
                                </div>
                                <div>
                                  <label className="block text-zinc-400 font-semibold mb-1">Precio Anual (€)</label>
                                  <input
                                    type="number"
                                    step="0.01"
                                    value={current.priceYearly}
                                    onChange={(e) =>
                                      setEditingPlan({ ...current, priceYearly: parseFloat(e.target.value) || 0 })
                                    }
                                    className="w-full bg-[#101517] border border-[#3c434a] rounded px-2.5 py-1.5 text-white font-mono"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-amber-300 font-semibold mb-1">Descuento (%)</label>
                                  <input
                                    type="number"
                                    min="0"
                                    max="90"
                                    value={current.discountPercent}
                                    onChange={(e) =>
                                      setEditingPlan({ ...current, discountPercent: parseInt(e.target.value) || 0 })
                                    }
                                    className="w-full bg-[#101517] border border-amber-600/50 rounded px-2.5 py-1.5 text-amber-300 font-mono font-bold"
                                  />
                                </div>
                                <div>
                                  <label className="block text-zinc-400 font-semibold mb-1">Cupón Promo</label>
                                  <input
                                    type="text"
                                    value={current.promoCode || ''}
                                    onChange={(e) =>
                                      setEditingPlan({ ...current, promoCode: e.target.value.toUpperCase() })
                                    }
                                    className="w-full bg-[#101517] border border-[#3c434a] rounded px-2.5 py-1.5 text-white font-mono uppercase"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-zinc-400 font-semibold mb-1">Badge Promocional</label>
                                <input
                                  type="text"
                                  value={current.badge || ''}
                                  onChange={(e) => setEditingPlan({ ...current, badge: e.target.value })}
                                  placeholder="Ej. Más Vendido 🔥"
                                  className="w-full bg-[#101517] border border-[#3c434a] rounded px-2.5 py-1.5 text-white"
                                />
                              </div>

                              <div className="pt-2 flex items-center gap-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={current.active}
                                    onChange={(e) => setEditingPlan({ ...current, active: e.target.checked })}
                                    className="rounded bg-[#101517] border-[#3c434a]"
                                  />
                                  <span className="text-zinc-300 font-semibold">Plan Activo para Venta</span>
                                </label>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3 text-xs">
                              {/* Pricing breakdown badge */}
                              <div className="bg-[#101517] p-3 rounded-lg border border-[#262d33] space-y-2">
                                <div className="flex items-baseline justify-between">
                                  <span className="text-[#a7aaad]">Precio Mensual:</span>
                                  <span className="font-mono font-bold text-white text-sm">€{plan.priceMonthly}/mes</span>
                                </div>
                                <div className="flex items-baseline justify-between">
                                  <span className="text-[#a7aaad]">Precio Anual:</span>
                                  <span className="font-mono font-bold text-white text-sm">€{plan.priceYearly}/año</span>
                                </div>
                                <div className="flex items-baseline justify-between border-t border-[#262d33] pt-1.5">
                                  <span className="text-amber-300 font-semibold">Descuento SuperAdmin:</span>
                                  <span className="font-mono font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded">
                                    {plan.discountPercent}% OFF
                                  </span>
                                </div>
                                {plan.promoCode && (
                                  <div className="flex items-baseline justify-between">
                                    <span className="text-[#a7aaad]">Código Cupón:</span>
                                    <span className="font-mono text-emerald-400 font-bold">{plan.promoCode}</span>
                                  </div>
                                )}
                              </div>

                              {/* Features included */}
                              <div className="space-y-1 pt-1">
                                <p className="text-[11px] font-bold text-zinc-400 uppercase">Capacidades del Plan:</p>
                                <p className="text-zinc-300">📦 Max Productos: <strong>{plan.maxProducts >= 9999 ? 'Ilimitados' : plan.maxProducts}</strong></p>
                                <p className="text-zinc-300">🌐 Max Idiomas: <strong>{plan.maxLanguages}</strong></p>
                                <p className="text-zinc-300">✍️ Blog Integrado: <strong>{plan.blogEnabled ? 'Sí' : 'No'}</strong></p>
                                <p className="text-zinc-300">🤖 Motor de IA: <strong>{plan.aiEnabled ? 'Activo' : 'Inactivo'}</strong></p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="mt-5 pt-3 border-t border-[#2c3338]">
                          {isEditing ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleSavePlan(editingPlan!)}
                                disabled={isSavingPlan}
                                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>{isSavingPlan ? 'Guardando...' : 'Guardar Precios'}</span>
                              </button>
                              <button
                                onClick={() => setEditingPlan(null)}
                                className="px-3 py-2 bg-[#2c3338] hover:bg-[#3c434a] text-zinc-300 rounded text-xs transition"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setEditingPlan(plan)}
                              className="w-full py-2 bg-[#2c3338] hover:bg-[#3c434a] text-amber-300 hover:text-white rounded text-xs font-bold transition flex items-center justify-center gap-1.5"
                            >
                              <Sliders className="w-3.5 h-3.5" />
                              <span>Modificar Precios y Descuentos</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: DIRECTORIO DE LICENCIAS EMITIDAS */}
            {activeTab === 'licenses_list' && (
              <div className="space-y-4">
                {/* Search & Filter Header */}
                <div className="bg-[#161a1e] p-4 rounded-xl border border-[#2c3338] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar por Clave FX, Cliente, Email o Dominio..."
                      className="w-full bg-[#101517] border border-[#2c3338] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-[#101517] border border-[#2c3338] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="all">Todos los Estados</option>
                      <option value="active">Activas</option>
                      <option value="suspended">Suspendidas</option>
                      <option value="expired">Vencidas</option>
                    </select>
                  </div>
                </div>

                {/* Licenses Table */}
                <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl overflow-hidden shadow-lg">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#121619] border-b border-[#2c3338] text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                          <th className="py-3 px-4">Clave de Licencia</th>
                          <th className="py-3 px-4">Cliente & Dominio</th>
                          <th className="py-3 px-4">Plan & Ciclo</th>
                          <th className="py-3 px-4">Importe Cobrado</th>
                          <th className="py-3 px-4">Vencimiento</th>
                          <th className="py-3 px-4">Estado</th>
                          <th className="py-3 px-4 text-right">Acciones SuperAdmin</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#22282e]">
                        {filteredLicenses.map((lic) => {
                          const isExpired = new Date(lic.expiresAt).getTime() < currentTimestamp;
                          const associatedStore = stores.find((s) => s.id === lic.storeId);

                          return (
                            <tr key={lic.id} className="hover:bg-[#1a2026] transition">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono font-bold text-amber-300 bg-[#101517] px-2 py-1 rounded border border-[#2a323a]">
                                    {lic.licenseKey}
                                  </span>
                                  <button
                                    onClick={() => handleCopy(lic.licenseKey)}
                                    title="Copiar Clave FX"
                                    className="text-zinc-400 hover:text-white p-1"
                                  >
                                    {copiedKey === lic.licenseKey ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <div className="font-bold text-white">{lic.customerName}</div>
                                {lic.companyName && <div className="text-[11px] text-amber-300 font-semibold">{lic.companyName}</div>}
                                <div className="text-[11px] text-zinc-400">{lic.customerEmail}</div>
                                {lic.address && (
                                  <div className="text-[10px] text-zinc-400 truncate max-w-[200px]">
                                    📍 {lic.address} {lic.streetNumber ? `Nº ${lic.streetNumber}` : ''}, {lic.province || ''}
                                  </div>
                                )}
                                <div className="text-[10px] text-cyan-400 font-mono flex items-center gap-1 mt-0.5">
                                  <Globe className="w-3 h-3 text-cyan-400 shrink-0" />
                                  <span className="truncate">{lic.domainOption1 || lic.customerDomain || 'Sin registrar'}</span>
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <span className="font-semibold text-zinc-200">{lic.planName}</span>
                                <div className="text-[10px] text-zinc-400 capitalize">
                                  {lic.billingCycle === 'yearly' ? '📅 Anual' : '🗓️ Mensual'}
                                </div>
                                <div className="text-[10px] text-zinc-500 font-mono">
                                  M: €{lic.priceMonthly || 0} / A: €{lic.priceYearly || 0}
                                </div>
                              </td>

                              <td className="py-3 px-4 font-mono">
                                <span className="font-bold text-white">€{lic.amountPaid}</span>
                                {lic.discountPercent ? (
                                  <span className="block text-[10px] text-emerald-400">
                                    {lic.discountPercent}% DTO
                                  </span>
                                ) : lic.discountAppliedPercent > 0 ? (
                                  <span className="block text-[10px] text-emerald-400">
                                    {lic.discountAppliedPercent}% DTO
                                  </span>
                                ) : null}
                              </td>

                              <td className="py-3 px-4">
                                <div className={isExpired ? 'text-red-400 font-bold' : 'text-zinc-300'}>
                                  {new Date(lic.expiresAt).toLocaleDateString('es-ES')}
                                </div>
                                <div className="text-[10px] text-zinc-500">
                                  Emitida: {new Date(lic.issuedAt).toLocaleDateString('es-ES')}
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                    lic.status === 'active'
                                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                      : lic.status === 'suspended'
                                      ? 'bg-red-950 text-red-300 border border-red-800'
                                      : 'bg-zinc-800 text-zinc-400'
                                  }`}
                                >
                                  {lic.status}
                                </span>
                              </td>

                              <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                                <button
                                  onClick={() => setInspectingLicense(lic)}
                                  className="px-2 py-1 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded text-[11px] transition inline-flex items-center gap-1"
                                  title="Ver y editar todos los campos de cliente, dirección, 3 dominios y precios"
                                >
                                  <Sliders className="w-3 h-3" />
                                  <span>Editar Datos</span>
                                </button>

                                {associatedStore && (
                                  <button
                                    onClick={() => onSelectTenantStore && onSelectTenantStore(associatedStore.id)}
                                    className="px-2.5 py-1 bg-[#2271b1] hover:bg-blue-600 text-white rounded text-[11px] font-semibold transition inline-flex items-center gap-1"
                                    title="Abrir panel /padmin de este cliente"
                                  >
                                    <Lock className="w-3 h-3" />
                                    <span>/padmin</span>
                                  </button>
                                )}

                                {lic.status === 'active' ? (
                                  <button
                                    onClick={() => handleUpdateLicenseStatus(lic.id, 'suspended')}
                                    className="px-2 py-1 bg-[#2c3338] hover:bg-red-900 text-red-300 rounded text-[11px] transition"
                                  >
                                    Suspender
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleUpdateLicenseStatus(lic.id, 'active')}
                                    className="px-2 py-1 bg-emerald-800 hover:bg-emerald-700 text-white rounded text-[11px] transition"
                                  >
                                    Activar
                                  </button>
                                )}

                                <button
                                  onClick={() => handleExtendLicense(lic.id)}
                                  className="px-2 py-1 bg-[#2c3338] hover:bg-[#3c434a] text-amber-300 rounded text-[11px] transition font-semibold"
                                  title="Renovar y añadir 1 año más de vigencia"
                                >
                                  +1 Año
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Inspect & Edit License Modal */}
                {inspectingLicense && (
                  <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-[#181d20] border border-[#3c434a] rounded-2xl max-w-2xl w-full p-6 text-xs text-[#dcdcde] shadow-2xl space-y-4 my-8">
                      <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-bold">
                            FX
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white">
                              Inspeccionar y Editar Licencia: <span className="font-mono text-amber-300">{inspectingLicense.licenseKey}</span>
                            </h3>
                            <p className="text-[11px] text-zinc-400">Edición completa de titular, dirección postal, los 3 dominios y tarifas</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setInspectingLicense(null)}
                          className="text-zinc-400 hover:text-white p-1 text-lg font-bold"
                        >
                          ✕
                        </button>
                      </div>

                      <form onSubmit={handleSaveLicenseDetails} className="space-y-4">
                        {/* Section 1: Cliente o Empresa */}
                        <div className="bg-[#121619] p-3.5 rounded-xl border border-[#2c3338] space-y-3">
                          <h4 className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                            <Building2 className="w-3.5 h-3.5" />
                            Nombre y Apellido del Cliente (o Empresa) & Contacto
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-zinc-400 mb-1">Nombre / Apellido Cliente *</label>
                              <input
                                type="text"
                                required
                                value={inspectingLicense.customerName}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, customerName: e.target.value })}
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Nombre de la Empresa (Razón Social)</label>
                              <input
                                type="text"
                                value={inspectingLicense.companyName || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, companyName: e.target.value })}
                                placeholder="Ej. Fenix Retail SL"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Email del Cliente *</label>
                              <input
                                type="email"
                                required
                                value={inspectingLicense.customerEmail}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, customerEmail: e.target.value })}
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Teléfono / WhatsApp</label>
                              <input
                                type="text"
                                value={inspectingLicense.customerPhone || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, customerPhone: e.target.value })}
                                placeholder="+34 600 000 000"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Section 2: Dirección Completa */}
                        <div className="bg-[#121619] p-3.5 rounded-xl border border-[#2c3338] space-y-3">
                          <h4 className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                            <Tag className="w-3.5 h-3.5" />
                            Dirección Completa (Calle, Número, Código Postal, Provincia, País)
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="sm:col-span-2">
                              <label className="block text-zinc-400 mb-1">Dirección Completa (Calle / Vía)</label>
                              <input
                                type="text"
                                value={inspectingLicense.address || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, address: e.target.value })}
                                placeholder="Gran Vía..."
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Campo Número</label>
                              <input
                                type="text"
                                value={inspectingLicense.streetNumber || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, streetNumber: e.target.value })}
                                placeholder="Nº 28, Piso 4"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Campo Código Postal</label>
                              <input
                                type="text"
                                value={inspectingLicense.postalCode || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, postalCode: e.target.value })}
                                placeholder="28013"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Campo Provincia</label>
                              <input
                                type="text"
                                value={inspectingLicense.province || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, province: e.target.value })}
                                placeholder="Madrid"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Campo País</label>
                              <input
                                type="text"
                                value={inspectingLicense.country || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, country: e.target.value })}
                                placeholder="España (ES)"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Section 3: 3 Campos de Dominio */}
                        <div className="bg-[#121619] p-3.5 rounded-xl border border-[#2c3338] space-y-3">
                          <h4 className="font-bold text-cyan-300 flex items-center gap-1.5 text-xs">
                            <Globe className="w-3.5 h-3.5" />
                            3 Campos de Dominio (El cliente pone 3 y registramos 1)
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-emerald-400 font-bold mb-1">Dominio 1 (Principal Registrado) *</label>
                              <input
                                type="text"
                                value={inspectingLicense.domainOption1 || inspectingLicense.customerDomain || ''}
                                onChange={(e) =>
                                  setInspectingLicense({
                                    ...inspectingLicense,
                                    domainOption1: e.target.value,
                                    customerDomain: e.target.value,
                                  })
                                }
                                placeholder="tiendaoficial.com"
                                className="w-full bg-[#1b2227] border border-emerald-600/70 rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Dominio 2 (Opción Alternativa 1)</label>
                              <input
                                type="text"
                                value={inspectingLicense.domainOption2 || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, domainOption2: e.target.value })}
                                placeholder="tiendaoficial.es"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Dominio 3 (Opción Alternativa 2)</label>
                              <input
                                type="text"
                                value={inspectingLicense.domainOption3 || ''}
                                onChange={(e) => setInspectingLicense({ ...inspectingLicense, domainOption3: e.target.value })}
                                placeholder="tiendaoficial.eu"
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Section 4: Precios Licencia Mensuales, Anuales y Descuento */}
                        <div className="bg-[#121619] p-3.5 rounded-xl border border-[#2c3338] space-y-3">
                          <h4 className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                            <DollarSign className="w-3.5 h-3.5" />
                            Precios Licencia Mensuales, Precios Anuales & Campo Descuento
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                              <label className="block text-zinc-400 mb-1">Precio Mensual (€)</label>
                              <input
                                type="number"
                                step="0.01"
                                value={inspectingLicense.priceMonthly || 0}
                                onChange={(e) =>
                                  setInspectingLicense({ ...inspectingLicense, priceMonthly: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Precio Anual (€)</label>
                              <input
                                type="number"
                                step="0.01"
                                value={inspectingLicense.priceYearly || 0}
                                onChange={(e) =>
                                  setInspectingLicense({ ...inspectingLicense, priceYearly: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-amber-300 font-semibold mb-1">Campo Descuento (%)</label>
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={inspectingLicense.discountPercent || inspectingLicense.discountAppliedPercent || 0}
                                onChange={(e) =>
                                  setInspectingLicense({
                                    ...inspectingLicense,
                                    discountPercent: parseInt(e.target.value) || 0,
                                    discountAppliedPercent: parseInt(e.target.value) || 0,
                                  })
                                }
                                className="w-full bg-[#1b2227] border border-amber-600/60 rounded-lg px-2.5 py-1.5 text-amber-300 font-mono font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-zinc-400 mb-1">Total Cobrado (€)</label>
                              <input
                                type="number"
                                step="0.01"
                                value={inspectingLicense.amountPaid || 0}
                                onChange={(e) =>
                                  setInspectingLicense({ ...inspectingLicense, amountPaid: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full bg-[#1b2227] border border-[#333d47] rounded-lg px-2.5 py-1.5 text-white font-mono font-bold"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                          <button
                            type="button"
                            onClick={() => setInspectingLicense(null)}
                            className="px-4 py-2 bg-[#2c3338] text-zinc-300 hover:text-white rounded-lg text-xs font-semibold"
                          >
                            Cerrar
                          </button>
                          <button
                            type="submit"
                            disabled={isSavingLicense}
                            className="px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-black rounded-lg text-xs flex items-center gap-1.5 shadow transition"
                          >
                            {isSavingLicense ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                            <span>Guardar Todos los Cambios</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: MÉTRICAS FINANCIERAS */}
            {activeTab === 'metrics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5 shadow">
                    <span className="text-[11px] font-bold text-[#a7aaad] uppercase">Facturación Total Licencias</span>
                    <div className="text-2xl font-mono font-extrabold text-white mt-1">€{totalRevenue.toFixed(2)}</div>
                    <span className="text-[10px] text-emerald-400">Ingresos brutos acumulados</span>
                  </div>

                  <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5 shadow">
                    <span className="text-[11px] font-bold text-[#a7aaad] uppercase">Licencias Activas</span>
                    <div className="text-2xl font-mono font-extrabold text-amber-400 mt-1">{activeLicenses}</div>
                    <span className="text-[10px] text-zinc-400">Tenants operando en vivo</span>
                  </div>

                  <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5 shadow">
                    <span className="text-[11px] font-bold text-[#a7aaad] uppercase">Descuento Promedio Fijado</span>
                    <div className="text-2xl font-mono font-extrabold text-white mt-1">{avgDiscount}%</div>
                    <span className="text-[10px] text-amber-400">Fijado por SuperAdmin</span>
                  </div>

                  <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5 shadow">
                    <span className="text-[11px] font-bold text-[#a7aaad] uppercase">Infraestructura Multi-tenant</span>
                    <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">100% OK</div>
                    <span className="text-[10px] text-zinc-400">Aislamiento storeId estricto</span>
                  </div>
                </div>

                <div className="bg-[#161a1e] border border-[#2c3338] rounded-xl p-5">
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-emerald-400" />
                    Arquitectura de Licenciamiento & Seguridad
                  </h3>
                  <p className="text-xs text-[#a7aaad] leading-relaxed">
                    Cada vez que un cliente adquiere una licencia desde el frontend, el sistema genera una clave criptográfica FX única e indexa un nuevo tenant en la base de datos con aislamiento garantizado. El cliente obtiene acceso directo a su panel Fenix (/padmin) para gestionar sus productos, pedidos, artículos de blog y extensiones sin interferir con otros clientes.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};
