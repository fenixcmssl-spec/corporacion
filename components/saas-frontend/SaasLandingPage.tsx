'use client';

import React, { useState, useEffect } from 'react';
import { LicensePlan, StoreTheme, Store, License } from '@/lib/types';
import {
  Sparkles,
  CheckCircle2,
  Zap,
  Globe,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  BookOpen,
  Boxes,
  Languages,
  CreditCard,
  Building2,
  ExternalLink,
  ChevronRight,
  Tag,
  Star,
  Check,
  Lock,
  Layers,
  Palette,
  Terminal,
  RefreshCw
} from 'lucide-react';

interface SaasLandingPageProps {
  plans?: LicensePlan[];
  themes: StoreTheme[];
  onLicensePurchased: (store: Store, license: License) => void;
  onGoToSuperAdmin: () => void;
  onGoToDemoStore: (slug: string) => void;
}

export const SaasLandingPage: React.FC<SaasLandingPageProps> = ({
  plans: initialPlans = [],
  themes,
  onLicensePurchased,
  onGoToSuperAdmin,
  onGoToDemoStore,
}) => {
  const [plans, setPlans] = useState<LicensePlan[]>(initialPlans);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<LicensePlan | null>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  useEffect(() => {
    const fetchLivePlans = async () => {
      try {
        const res = await fetch('/api/saas/plans');
        const data = await res.json();
        if (data.success && data.data && data.data.length > 0) {
          setPlans(data.data);
          setSelectedPlan(data.data.find((p: LicensePlan) => p.isPopular) || data.data[0]);
        }
      } catch (e) {
        // keep initial
      }
    };
    fetchLivePlans();
  }, []);

  // Form State for purchasing license
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [streetNumber, setStreetNumber] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [province, setProvince] = useState('');
  const [country, setCountry] = useState('España (ES)');

  // 3 Domain fields
  const [domainOption1, setDomainOption1] = useState('');
  const [domainOption2, setDomainOption2] = useState('');
  const [domainOption3, setDomainOption3] = useState('');

  const [storeName, setStoreName] = useState('');
  const [slug, setSlug] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [currency, setCurrency] = useState('EUR');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState(themes[0]?.id || 'modern-minimal');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchasedData, setPurchasedData] = useState<{ store: Store; license: License } | null>(null);

  // Auto-generate slug from store name or domain option 1
  const handleStoreNameChange = (val: string) => {
    setStoreName(val);
    if (!slug || slug === val.toLowerCase().replace(/[^a-z0-9]/g, '')) {
      const generated = val
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generated);
    }
  };

  const handleDomain1Change = (val: string) => {
    setDomainOption1(val);
    if (!customDomain) {
      setCustomDomain(val);
    }
  };

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const code = promoCode.trim().toUpperCase();
    if (code === 'PRO25' || code === 'STARTER15' || code === 'VIPENTERPRISE' || code === 'FENIXLAUNCH') {
      setAppliedPromo(code);
      setError(null);
    } else {
      setError('Código promocional no válido o expirado.');
    }
  };

  const calculateFinalPrice = (plan: LicensePlan) => {
    const base = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
    let discount = plan.discountPercent || 0;
    if (appliedPromo === 'FENIXLAUNCH') discount = Math.min(60, discount + 15);
    else if (appliedPromo) discount = Math.min(60, discount + 10);

    const discountAmount = (base * discount) / 100;
    const finalPrice = Math.max(0, base - discountAmount);
    return {
      base,
      discount,
      finalPrice: Number(finalPrice.toFixed(2)),
      monthlyEquivalent: billingCycle === 'yearly' ? Number((finalPrice / 12).toFixed(2)) : finalPrice,
    };
  };

  const handleBuyLicense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    if (!customerName || !customerEmail || !storeName || !slug) {
      setError('Por favor completa todos los campos requeridos marcados con (*).');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch('/api/saas/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan.id,
          billingCycle,
          promoCode: appliedPromo || promoCode,
          customerName,
          companyName: companyName || undefined,
          customerEmail,
          customerPhone: customerPhone || undefined,
          address: address || undefined,
          streetNumber: streetNumber || undefined,
          postalCode: postalCode || undefined,
          province: province || undefined,
          country: country || undefined,
          domainOption1: domainOption1 || undefined,
          domainOption2: domainOption2 || undefined,
          domainOption3: domainOption3 || undefined,
          storeName,
          slug,
          customDomain: domainOption1 || customDomain || undefined,
          currency,
          activeThemeId: selectedThemeId,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al procesar la compra de licencia.');
      }

      setPurchasedData(data.data);
      onLicensePurchased(data.data.store, data.data.license);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openCheckoutForPlan = (plan: LicensePlan) => {
    setSelectedPlan(plan);
    setPurchasedData(null);
    setIsCheckoutModalOpen(true);
    if (plan.promoCode) {
      setPromoCode(plan.promoCode);
      setAppliedPromo(plan.promoCode);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1013] text-zinc-100 font-sans selection:bg-orange-500 selection:text-black">
      {/* 1. Global SaaS Navbar */}
      <header className="sticky top-0 z-40 bg-[#12161a]/95 backdrop-blur border-b border-[#222930] px-4 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-black text-black text-base font-mono shadow-md">
              W
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
                FenixCMS <span className="text-[10px] bg-orange-500/20 text-orange-400 border border-orange-500/30 px-1.5 py-0.5 rounded font-mono font-bold">SaaS v2.4</span>
              </span>
              <p className="text-[10px] text-zinc-400 hidden sm:block">Plataforma Multidominio • Tienda + Blog + Licencias</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs text-zinc-300 font-medium">
            <a href="#planes" className="hover:text-white transition">Planes & Licencias</a>
            <a href="#caracteristicas" className="hover:text-white transition">Características</a>
            <a href="#demo" className="hover:text-white transition">Demos en Vivo</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onGoToSuperAdmin}
              className="text-xs bg-[#1d2327] hover:bg-[#2c3338] text-amber-300 hover:text-white border border-[#3c434a] px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition"
              title="Panel exclusivo para Super Administrador"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">SuperAdmin Licencias</span>
            </button>

            <button
              onClick={() => openCheckoutForPlan(plans[1] || plans[0])}
              className="text-xs bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-extrabold px-4 py-2 rounded-lg shadow-md hover:shadow-orange-500/20 transition transform active:scale-95 flex items-center gap-1.5"
            >
              <span>Comprar Licencia</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative px-4 pt-16 pb-20 max-w-6xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-transparent border border-orange-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-orange-300 animate-pulse">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>¡Descuentos Especiales de Lanzamiento por Tiempo Limitado!</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
          Lanza tu <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Tienda Online + Blog</span> con tu propio dominio en segundos
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          El CMS SaaS multi-dominio y multi-idioma más potente y fácil de usar del mercado. Adquiere tu licencia, asigna tu dominio y gestiona tu catálogo, ventas y artículos con Inteligencia Artificial.
        </p>

        {/* Feature Highlights Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 text-xs text-zinc-300">
          <span className="flex items-center gap-1.5 bg-[#161a1e] border border-[#2a323a] px-3 py-1.5 rounded-lg">
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" /> Tienda Online Integrada
          </span>
          <span className="flex items-center gap-1.5 bg-[#161a1e] border border-[#2a323a] px-3 py-1.5 rounded-lg">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Blog & Artículos con IA
          </span>
          <span className="flex items-center gap-1.5 bg-[#161a1e] border border-[#2a323a] px-3 py-1.5 rounded-lg">
            <Globe className="w-3.5 h-3.5 text-amber-400" /> Multidominio Propio (CNAME)
          </span>
          <span className="flex items-center gap-1.5 bg-[#161a1e] border border-[#2a323a] px-3 py-1.5 rounded-lg">
            <Languages className="w-3.5 h-3.5 text-purple-400" /> Multi-Idioma en 1-Clic
          </span>
        </div>
      </section>

      {/* 3. Pricing & License Plans Section */}
      <section id="planes" className="px-4 py-12 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Precios de Licencias y Planes de Suscripción
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
            Elige el plan adecuado para tu negocio. Todas las licencias incluyen aprovisionamiento instantáneo de frontend + backend de gestión.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center bg-[#161a1e] p-1 rounded-xl border border-[#2a323a] shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                billingCycle === 'monthly'
                  ? 'bg-[#2563eb] text-white shadow'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Facturación Mensual
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black font-extrabold shadow'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>Pago Anual</span>
              <span className="text-[10px] bg-black/40 text-white px-1.5 py-0.2 rounded font-bold">
                Ahorra hasta 30%
              </span>
            </button>
          </div>
        </div>

        {/* License Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => {
            const pricing = calculateFinalPrice(plan);
            const isFeatured = plan.slug === 'growth';

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[#1c2228] to-[#12161a] border-2 border-orange-500 shadow-2xl shadow-orange-500/10 -translate-y-1'
                    : 'bg-[#14181c] border border-[#262e36] hover:border-[#38434e]'
                }`}
              >
                {/* Badge if featured */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-amber-400 text-black text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    {plan.discountPercent > 0 && (
                      <span className="text-[10px] bg-red-950 text-red-300 border border-red-800 px-2 py-0.5 rounded-full font-bold">
                        {plan.discountPercent}% DTO SuperAdmin
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-zinc-400 mt-2 min-h-[36px]">{plan.tagline}</p>

                  {/* Price Block */}
                  <div className="mt-5 p-4 rounded-xl bg-[#0e1114] border border-[#1e242a]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
                        €{pricing.finalPrice}
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        /{billingCycle === 'yearly' ? 'año' : 'mes'}
                      </span>
                    </div>

                    {pricing.discount > 0 && (
                      <div className="flex items-center gap-2 mt-1 text-[11px]">
                        <span className="text-zinc-500 line-through">€{pricing.base}</span>
                        <span className="text-emerald-400 font-semibold">
                          Ahorras €{(pricing.base - pricing.finalPrice).toFixed(2)}
                        </span>
                      </div>
                    )}

                    {billingCycle === 'yearly' && (
                      <p className="text-[11px] text-zinc-400 mt-1">
                        Equivalente a <strong className="text-zinc-200">€{pricing.monthlyEquivalent}/mes</strong>
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="mt-6 space-y-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Incluido en la Licencia:</p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#222930]">
                  <button
                    onClick={() => openCheckoutForPlan(plan)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                      isFeatured
                        ? 'bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-black shadow-lg shadow-orange-500/20'
                        : 'bg-[#2271b1] hover:bg-blue-600 text-white'
                    }`}
                  >
                    <span>Comprar Licencia y Crear Sitio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-zinc-500 mt-2">
                    Activación instantánea • Clave FX única • Sin comisiones ocultas
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Live Demos Showcase */}
      <section id="demo" className="px-4 py-16 max-w-7xl mx-auto border-t border-[#1f262d]">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Explora Sitios Creados con Licencias FenixCMS
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
            Haz clic en cualquiera de las tiendas de demostración para ver el frontend de tienda y blog en acción con multidominio y multiidioma.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            onClick={() => onGoToDemoStore('nordic-living')}
            className="bg-[#14181c] border border-[#262e36] hover:border-blue-500 rounded-2xl p-5 cursor-pointer group transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-white group-hover:text-blue-400 transition">Nordic Living</span>
              <span className="text-[10px] bg-blue-950 text-blue-300 px-2 py-0.5 rounded">nordicliving.store</span>
            </div>
            <p className="text-xs text-zinc-400 line-clamp-2">
              Muebles y decoración escandinava. Tienda completa con blog de tendencias y catálogo en 5 idiomas.
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-blue-400 font-semibold">
              <span>Visitar Tienda & Blog →</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => onGoToDemoStore('tokyo-cyber-tech')}
            className="bg-[#14181c] border border-[#262e36] hover:border-cyan-500 rounded-2xl p-5 cursor-pointer group transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition">Tokyo Cyber Tech</span>
              <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">tokyocyber.tech</span>
            </div>
            <p className="text-xs text-zinc-400 line-clamp-2">
              Gadgets y periféricos gaming. Tema Cyber Dark con checkout ultra rápido y blog de hardware.
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-cyan-400 font-semibold">
              <span>Visitar Tienda & Blog →</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => onGoToDemoStore('atelier-milano')}
            className="bg-[#14181c] border border-[#262e36] hover:border-amber-500 rounded-2xl p-5 cursor-pointer group transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-white group-hover:text-amber-400 transition">Atelier Milano</span>
              <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded">ateliermilano.it</span>
            </div>
            <p className="text-xs text-zinc-400 line-clamp-2">
              Moda y marroquinería de lujo italiana. Multi-idioma en italiano, inglés, francés y español.
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-amber-400 font-semibold">
              <span>Visitar Tienda & Blog →</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Checkout & License Purchase Modal */}
      {isCheckoutModalOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#161a1e] border border-[#2a323a] rounded-2xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl text-zinc-200 relative my-8">
            {/* Close button */}
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-lg"
            >
              ✕
            </button>

            {purchasedData ? (
              /* Success Certificate View */
              <div className="text-center space-y-5 py-4">
                <div className="w-16 h-16 bg-emerald-950 border border-emerald-600 rounded-full flex items-center justify-center mx-auto text-emerald-400 shadow-lg">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white">¡Licencia Fenix Emitida con Éxito!</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Tu instancia SaaS ha sido aprovisionada con base de datos aislada, tienda online y blog integrados.
                  </p>
                </div>

                <div className="p-4 bg-[#0e1114] border border-[#242b32] rounded-xl text-left space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-[#242b32] pb-2">
                    <span className="text-zinc-400">Clave de Licencia FX:</span>
                    <span className="font-mono font-bold text-amber-300 text-sm">{purchasedData.license.licenseKey}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#242b32] pb-2">
                    <span className="text-zinc-400">Cliente / Empresa:</span>
                    <span className="font-bold text-white">
                      {purchasedData.license.customerName} {purchasedData.license.companyName ? `(${purchasedData.license.companyName})` : ''}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#242b32] pb-2">
                    <span className="text-zinc-400">Dirección Registrada:</span>
                    <span className="text-zinc-300">
                      {purchasedData.license.address || 'Principal'}, Nº {purchasedData.license.streetNumber || '1'} • CP {purchasedData.license.postalCode || '28001'} ({purchasedData.license.province || 'Madrid'}, {purchasedData.license.country || 'ES'})
                    </span>
                  </div>
                  <div className="flex flex-col border-b border-[#242b32] pb-2">
                    <span className="text-zinc-400 mb-1">3 Dominios Solicitados (1 Activo):</span>
                    <div className="space-y-0.5 font-mono text-[11px]">
                      <div className="text-emerald-400 font-bold">1. {purchasedData.license.domainOption1 || purchasedData.store.customDomain} (Activo)</div>
                      {purchasedData.license.domainOption2 && <div className="text-zinc-400">2. {purchasedData.license.domainOption2} (Alternativo)</div>}
                      {purchasedData.license.domainOption3 && <div className="text-zinc-400">3. {purchasedData.license.domainOption3} (Alternativo)</div>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#242b32] pb-2">
                    <span className="text-zinc-400">Plan & Facturación:</span>
                    <span className="font-bold text-emerald-400 uppercase">
                      {purchasedData.license.planName} • {purchasedData.license.billingCycle === 'yearly' ? 'Anual' : 'Mensual'} (€{purchasedData.license.amountPaid})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Válida hasta:</span>
                    <span className="font-semibold text-zinc-300">
                      {new Date(purchasedData.license.expiresAt).toLocaleDateString('es-ES')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => {
                      setIsCheckoutModalOpen(false);
                      onLicensePurchased(purchasedData.store, purchasedData.license);
                    }}
                    className="w-full py-3 bg-[#2271b1] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Ir al Panel de Control (/padmin)</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsCheckoutModalOpen(false);
                      onGoToDemoStore(purchasedData.store.slug);
                    }}
                    className="w-full py-3 bg-[#00a32a] hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Ver Tienda & Blog en Vivo</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Purchase Form */
              <form onSubmit={handleBuyLicense} className="space-y-5 max-h-[80vh] overflow-y-auto pr-1">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 uppercase tracking-wider">
                    <Tag className="w-3.5 h-3.5" /> Compra & Registro de Licencia Fenix SaaS
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    Adquirir Licencia: {selectedPlan.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Completa los datos del cliente/empresa, dirección oficial y tus 3 opciones de dominio preferidas.
                  </p>
                </div>

                {error && (
                  <div className="p-3 bg-red-950/80 border border-red-800 rounded-xl text-xs text-red-200">
                    {error}
                  </div>
                )}

                {/* Precios Licencia Mensuales y Anuales + Descuento */}
                {(() => {
                  const pricing = calculateFinalPrice(selectedPlan);
                  return (
                    <div className="p-4 bg-[#0e1114] border border-[#242b32] rounded-xl space-y-3 text-xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span className="text-zinc-400 block text-[11px]">Modalidad de Pago de la Licencia:</span>
                          <div className="inline-flex items-center bg-[#181d22] p-1 rounded-lg border border-[#2c353e] mt-1">
                            <button
                              type="button"
                              onClick={() => setBillingCycle('monthly')}
                              className={`px-3 py-1 rounded text-xs font-semibold transition ${
                                billingCycle === 'monthly'
                                  ? 'bg-[#2563eb] text-white shadow'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              Mensual: €{selectedPlan.priceMonthly}/mes
                            </button>
                            <button
                              type="button"
                              onClick={() => setBillingCycle('yearly')}
                              className={`px-3 py-1 rounded text-xs font-bold transition ${
                                billingCycle === 'yearly'
                                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black shadow'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              Anual: €{selectedPlan.priceYearly}/año (Ahorro)
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-zinc-400 block text-[11px]">Total a Pagar:</span>
                          <div className="flex items-baseline justify-end gap-2">
                            <span className="text-2xl font-black font-mono text-white">€{pricing.finalPrice}</span>
                            {pricing.discount > 0 && (
                              <span className="text-xs text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                                {pricing.discount}% DTO
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#1e252c]">
                        <span className="text-zinc-400 text-[11px]">Cupón de Descuento:</span>
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="PRO25 / FENIXLAUNCH"
                          className="bg-[#1a2026] border border-[#333d47] px-2.5 py-1 rounded text-xs text-white uppercase font-mono w-40"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="bg-[#2c3338] hover:bg-[#3c434a] text-amber-300 hover:text-white px-3 py-1 rounded text-xs font-bold transition"
                        >
                          Aplicar Descuento
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {/* 1. SECCIÓN: DATOS DEL CLIENTE / EMPRESA */}
                <div className="space-y-3 pt-1">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-[#242b32] pb-1.5">
                    <Building2 className="w-3.5 h-3.5" /> 1. Nombre y Apellido del Cliente (o Empresa)
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Nombre y Apellido del Cliente *</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ej. Juan Pérez García"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Nombre de la Empresa / Razón Social</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Ej. Inversiones Fénix S.L."
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Email del Titular *</label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="juan@miempresa.com"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Teléfono / WhatsApp</label>
                      <input
                        type="text"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+34 600 000 000"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. SECCIÓN: DIRECCIÓN COMPLETA */}
                <div className="space-y-3 pt-1">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-[#242b32] pb-1.5">
                    <Globe className="w-3.5 h-3.5" /> 2. Dirección Completa
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block text-zinc-300 font-semibold mb-1">Dirección Completa (Calle, Avenida, etc.)</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ej. Calle Gran Vía, Portal 4"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Campo Número</label>
                      <input
                        type="text"
                        value={streetNumber}
                        onChange={(e) => setStreetNumber(e.target.value)}
                        placeholder="Ej. 28 - Piso 3B"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Campo Código Postal</label>
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="Ej. 28013"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Campo Provincia</label>
                      <input
                        type="text"
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        placeholder="Ej. Madrid"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Campo País</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      >
                        <option value="España (ES)">España (ES)</option>
                        <option value="Italia (IT)">Italia (IT)</option>
                        <option value="Francia (FR)">Francia (FR)</option>
                        <option value="Alemania (DE)">Alemania (DE)</option>
                        <option value="Portugal (PT)">Portugal (PT)</option>
                        <option value="Reino Unido (UK)">Reino Unido (UK)</option>
                        <option value="Estados Unidos (USA)">Estados Unidos (USA)</option>
                        <option value="México (MX)">México (MX)</option>
                        <option value="Colombia (CO)">Colombia (CO)</option>
                        <option value="Argentina (AR)">Argentina (AR)</option>
                        <option value="Chile (CL)">Chile (CL)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. SECCIÓN: 3 CAMPOS DE DOMINIO O SUBDOMINIO (Registraremos 1) */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between border-b border-[#242b32] pb-1.5">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5" /> 3 Campos de Dominio o Subdominio (Registraremos 1)
                    </h4>
                    <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded font-bold">
                      1 Registro / Activación Incluido
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    Introduce tu dominio propio (ej. <span className="text-emerald-300 font-mono">latotaltienda.com</span>) o un subdominio SaaS (ej. <span className="text-amber-300 font-mono">subasta.fenixcms.es</span>). Si introdujiste alternativas, registraremos la primera disponible.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="block text-emerald-400 font-bold mb-1">
                        1. Dominio o Subdominio (Principal) *
                      </label>
                      <input
                        type="text"
                        value={domainOption1}
                        onChange={(e) => handleDomain1Change(e.target.value)}
                        placeholder="latotaltienda.com o subasta.fenixcms.es"
                        className="w-full bg-[#0e1114] border border-emerald-600/60 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">
                        2. Opción 2 (Alternativa)
                      </label>
                      <input
                        type="text"
                        value={domainOption2}
                        onChange={(e) => setDomainOption2(e.target.value)}
                        placeholder="ej. latotaltienda.es o fenix.shop"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">
                        3. Opción 3 (Alternativa)
                      </label>
                      <input
                        type="text"
                        value={domainOption3}
                        onChange={(e) => setDomainOption3(e.target.value)}
                        placeholder="ej. mitienda.fenixcms.store"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. SECCIÓN: CONFIGURACIÓN INICIAL DE TIENDA */}
                <div className="space-y-3 pt-1">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-[#242b32] pb-1.5">
                    <ShoppingBag className="w-3.5 h-3.5" /> 4. Configuración de Tienda y Catálogo
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Nombre Comercial de la Tienda *</label>
                      <input
                        type="text"
                        required
                        value={storeName}
                        onChange={(e) => handleStoreNameChange(e.target.value)}
                        placeholder="Ej. Moda Urbana Premier"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Slug / Subdominio SaaS *</label>
                      <input
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                        placeholder="moda-urbana-premier"
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-orange-500"
                      />
                      <span className="text-[10px] text-zinc-500 mt-0.5 block font-mono">
                        /store/{slug || 'mi-tienda'}
                      </span>
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Moneda Principal</label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      >
                        <option value="EUR">EUR (€) - Europa</option>
                        <option value="USD">USD ($) - Dólares</option>
                        <option value="GBP">GBP (£) - Reino Unido</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-semibold mb-1">Tema Visual Inicial</label>
                      <select
                        value={selectedThemeId}
                        onChange={(e) => setSelectedThemeId(e.target.value)}
                        className="w-full bg-[#0e1114] border border-[#2a323a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                      >
                        {themes.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#242b32]">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-black font-black rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Aprovisionando Base de Datos, Dominio y Licencia Fenix...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4" />
                        <span>Confirmar Compra de Licencia y Activar Mi Tienda</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-zinc-500 mt-2">
                    🔒 Registro con entrega instantánea de Clave FX, certificado de autenticidad y acceso a /padmin.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
