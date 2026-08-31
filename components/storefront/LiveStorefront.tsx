'use client';

import React, { useState, useEffect } from 'react';
import {
  Store,
  Product,
  StoreTheme,
  StorePlugin,
  StoreTranslation,
  BlogPost,
  AuctionItem,
  PropertyItem,
  ClassifiedAd,
} from '@/lib/types';
import { db } from '@/lib/db';
import { getI18n, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/lib/i18n';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Tag,
  Star,
  ShieldCheck,
  Truck,
  ArrowRight,
  Globe,
  Eye,
  CreditCard,
  Building2,
  Layers,
  BookOpen,
  Calendar,
  User,
  Clock,
  Gavel,
  Megaphone,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Phone,
  Flame,
  TrendingUp,
} from 'lucide-react';

interface LiveStorefrontProps {
  store: Store;
  products: Product[];
  theme: StoreTheme;
  plugins: StorePlugin[];
  translations: StoreTranslation[];
  onOrderPlaced: () => void;
  onGoToPadmin: () => void;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export const LiveStorefront: React.FC<LiveStorefrontProps> = ({
  store,
  products,
  theme,
  plugins,
  translations,
  onOrderPlaced,
  onGoToPadmin,
}) => {
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>(
    (store.defaultLanguage as SupportedLanguage) || 'es'
  );
  const [viewSection, setViewSection] = useState<
    'store' | 'blog' | 'auctions' | 'real_estate' | 'classifieds'
  >('store');

  const t = getI18n(currentLang);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Auctions, Properties, Classifieds data
  const [auctions, setAuctions] = useState<AuctionItem[]>([]);
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [classifieds, setClassifieds] = useState<ClassifiedAd[]>([]);
  const [activeAuctionBid, setActiveAuctionBid] = useState<AuctionItem | null>(null);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [bidderName, setBidderName] = useState('');
  const [bidSuccess, setBidSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch('/api/padmin/blog?status=published', {
          headers: { 'x-store-id': store.id },
        });
        const data = await res.json();
        if (data.success) {
          setBlogPosts(data.data);
        }
      } catch (e) {
        // ignore
      }
    };
    fetchBlog();

    // Load sub-modules data
    setAuctions(db.getAuctionsByStore(store.id));
    setProperties(db.getPropertiesByStore(store.id));
    setClassifieds(db.getClassifiedAdsByStore(store.id));
  }, [store.id]);

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Checkout Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('stripe_credit_card');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderSuccessData, setOrderSuccessData] = useState<any | null>(null);

  // Active plugins
  const whatsappPlugin = plugins.find((p) => p.pluginKey === 'whatsapp_chat' && p.enabled);
  const aiSeoPlugin = plugins.find((p) => p.pluginKey === 'ai_seo' && p.enabled);
  const reviewsPlugin = plugins.find((p) => p.pluginKey === 'reviews' && p.enabled);
  const couponsPlugin = plugins.find((p) => p.pluginKey === 'coupons' && p.enabled);

  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean)];

  // Helper to get translated text
  const getTrans = (productId: string, field: 'name' | 'description', fallback: string) => {
    if (currentLang === store.defaultLanguage) return fallback;
    const tr = translations.find(
      (item) => item.entityId === productId && item.lang === currentLang && item.field === field
    );
    return tr ? tr.translatedText : fallback;
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const translatedName = getTrans(p.id, 'name', p.name);
    const matchesSearch =
      translatedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Cart Totals
  const rawSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = appliedCoupon ? rawSubtotal * 0.1 : 0;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const taxAmount = (subtotal * store.taxRatePercent) / 100;
  const isFreeShipping = subtotal >= store.freeShippingMin;
  const shippingAmount = subtotal === 0 ? 0 : isFreeShipping ? 0 : store.shippingCost;
  const totalAmount = subtotal + taxAmount + shippingAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    if (!couponCode.trim()) return;

    if (
      couponCode.toUpperCase() === 'FENIX10' ||
      (couponsPlugin && couponCode.toUpperCase() === (couponsPlugin.config?.activeCode || 'FENIX10'))
    ) {
      setAppliedCoupon(couponCode.toUpperCase());
    } else {
      setCouponError('Cupón no válido o expirado.');
    }
  };

  const handlePlaceBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAuctionBid) return;

    const res = db.placeBid(
      store.id,
      activeAuctionBid.id,
      bidderName || 'Comprador Online',
      bidAmount
    );

    if (res.success) {
      setBidSuccess(res.message);
      setAuctions(db.getAuctionsByStore(store.id));
      setTimeout(() => {
        setBidSuccess(null);
        setActiveAuctionBid(null);
      }, 2000);
    } else {
      alert(res.message);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !shippingAddress) {
      alert('Por favor complete los datos obligatorios.');
      return;
    }

    try {
      setIsSubmittingOrder(true);
      const res = await fetch(`/api/storefront/${store.slug}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress,
          paymentMethod,
          couponCode: appliedCoupon || undefined,
          items: cart.map((item) => ({
            productId: item.product.id,
            productName: getTrans(item.product.id, 'name', item.product.name),
            price: item.product.price,
            quantity: item.quantity,
            imageUrl: item.product.imageUrl,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al procesar pedido.');

      setOrderSuccessData(data);
      setCart([]);
      setIsCheckoutOpen(false);
      onOrderPlaced();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  return (
    <div
      className="min-h-screen rounded-2xl border transition overflow-hidden flex flex-col shadow-2xl"
      style={{
        backgroundColor: theme.palette.background,
        color: theme.palette.text,
        borderColor: `${theme.palette.secondary}40`,
        fontFamily: theme.fontFamily || 'inherit',
      }}
    >
      {/* Top Banner if configured */}
      {store.bannerText && (
        <div
          className="text-center py-2 px-4 text-xs font-semibold tracking-wide"
          style={{
            backgroundColor: theme.palette.primary,
            color: '#ffffff',
          }}
        >
          {store.bannerText}
        </div>
      )}

      {/* Store Header */}
      <header
        className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 backdrop-blur-md"
        style={{
          backgroundColor: `${theme.palette.surface}f0`,
          borderColor: `${theme.palette.secondary}30`,
        }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white shadow-sm"
              style={{ backgroundColor: theme.palette.primary }}
            >
              {store.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">{store.name}</h1>
              {store.customDomain && (
                <p className="text-[10px] opacity-70 font-mono flex items-center gap-1">
                  <Globe className="w-2.5 h-2.5" />
                  {store.customDomain}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar in Header */}
        <div className="relative flex-1 max-w-sm hidden sm:block">
          <Search className="w-4 h-4 opacity-50 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder={t.storefront.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none border transition"
            style={{
              backgroundColor: theme.palette.background,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          />
        </div>

        {/* Language Switcher, Cart & Back to Admin */}
        <div className="flex items-center gap-3">
          {/* Multilingual Selector */}
          <div
            className="flex items-center gap-1 text-xs border rounded-lg p-1"
            style={{ borderColor: `${theme.palette.secondary}40` }}
          >
            {store.supportedLangs.map((langCode) => {
              const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
              return (
                <button
                  key={langCode}
                  onClick={() => setCurrentLang(langCode as SupportedLanguage)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase transition flex items-center gap-1 ${
                    currentLang === langCode ? 'text-white shadow-sm' : 'opacity-60 hover:opacity-100'
                  }`}
                  style={currentLang === langCode ? { backgroundColor: theme.palette.primary } : {}}
                  title={langObj?.nativeName || langCode}
                >
                  <span>{langObj?.flag || '🌐'}</span>
                  <span>{langCode}</span>
                </button>
              );
            })}
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs shadow-sm transition transform active:scale-95 text-white"
            style={{ backgroundColor: theme.palette.primary }}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.storefront.cart}</span>
            {cart.length > 0 && (
              <span className="bg-white text-zinc-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>

          {/* Quick jump to /padmin */}
          <button
            onClick={onGoToPadmin}
            className="text-xs opacity-75 hover:opacity-100 flex items-center gap-1 border px-2.5 py-1.5 rounded-xl transition"
            style={{ borderColor: `${theme.palette.secondary}40` }}
            title="Abrir panel de administración"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">/padmin</span>
          </button>
        </div>
      </header>

      {/* Hero Welcome Banner */}
      <div
        className="py-10 px-6 sm:px-12 text-center border-b relative overflow-hidden"
        style={{
          backgroundColor: theme.palette.surface,
          borderColor: `${theme.palette.secondary}20`,
        }}
      >
        <div className="max-w-3xl mx-auto space-y-3 relative z-10">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: theme.palette.primary }}
          >
            {theme.name} • {t.dashboard.title}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{store.name}</h2>
          <p className="text-sm opacity-80 leading-relaxed max-w-xl mx-auto">
            {store.description ||
              'Descubre nuestra cuidada selección con la máxima garantía de calidad y envíos rápidos.'}
          </p>

          {/* Module Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setViewSection('store')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewSection === 'store'
                  ? 'text-white shadow-lg scale-105'
                  : 'border opacity-70 hover:opacity-100'
              }`}
              style={
                viewSection === 'store'
                  ? { backgroundColor: theme.palette.primary }
                  : { borderColor: `${theme.palette.secondary}40` }
              }
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{t.storefront.onlineStore} ({products.length})</span>
            </button>

            <button
              onClick={() => setViewSection('blog')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewSection === 'blog'
                  ? 'text-white shadow-lg scale-105'
                  : 'border opacity-70 hover:opacity-100'
              }`}
              style={
                viewSection === 'blog'
                  ? { backgroundColor: theme.palette.primary }
                  : { borderColor: `${theme.palette.secondary}40` }
              }
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.storefront.blog} ({blogPosts.length})</span>
            </button>

            <button
              onClick={() => setViewSection('auctions')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewSection === 'auctions'
                  ? 'text-white shadow-lg scale-105'
                  : 'border opacity-70 hover:opacity-100'
              }`}
              style={
                viewSection === 'auctions'
                  ? { backgroundColor: theme.palette.primary }
                  : { borderColor: `${theme.palette.secondary}40` }
              }
            >
              <Gavel className="w-3.5 h-3.5" />
              <span>{t.storefront.auctions} ({auctions.length})</span>
            </button>

            <button
              onClick={() => setViewSection('real_estate')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewSection === 'real_estate'
                  ? 'text-white shadow-lg scale-105'
                  : 'border opacity-70 hover:opacity-100'
              }`}
              style={
                viewSection === 'real_estate'
                  ? { backgroundColor: theme.palette.primary }
                  : { borderColor: `${theme.palette.secondary}40` }
              }
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.storefront.realEstate} ({properties.length})</span>
            </button>

            <button
              onClick={() => setViewSection('classifieds')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewSection === 'classifieds'
                  ? 'text-white shadow-lg scale-105'
                  : 'border opacity-70 hover:opacity-100'
              }`}
              style={
                viewSection === 'classifieds'
                  ? { backgroundColor: theme.palette.primary }
                  : { borderColor: `${theme.palette.secondary}40` }
              }
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>{t.storefront.classifieds} ({classifieds.length})</span>
            </button>
          </div>

          {/* Category Filter Pills (Only in store view) */}
          {viewSection === 'store' && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition ${
                    selectedCategory === cat
                      ? 'text-white shadow-md'
                      : 'border opacity-70 hover:opacity-100'
                  }`}
                  style={
                    selectedCategory === cat
                      ? { backgroundColor: theme.palette.primary }
                      : { borderColor: `${theme.palette.secondary}40` }
                  }
                >
                  {cat === 'all' ? t.storefront.allCategories : cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content: Store, Blog, Auctions, Real Estate, or Classifieds */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full">
        {/* VIEW 1: STORE */}
        {viewSection === 'store' && (
          filteredProducts.length === 0 ? (
            <div className="text-center py-16 opacity-60 text-sm">
              No se encontraron productos disponibles en esta categoría.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => {
                const displayName = getTrans(prod.id, 'name', prod.name);
                const displayDesc = getTrans(prod.id, 'description', prod.description);

                return (
                  <div
                    key={prod.id}
                    className={`group rounded-2xl overflow-hidden border transition flex flex-col justify-between ${
                      theme.cardStyle === 'elevated'
                        ? 'shadow-lg hover:shadow-xl'
                        : theme.cardStyle === 'minimal'
                        ? 'border-transparent hover:border-zinc-300'
                        : 'hover:border-zinc-500'
                    }`}
                    style={{
                      backgroundColor: theme.palette.surface,
                      borderColor: `${theme.palette.secondary}30`,
                    }}
                  >
                    {/* Image & Quick View trigger */}
                    <div className="relative aspect-square overflow-hidden bg-zinc-950/10">
                      <img
                        src={prod.imageUrl}
                        alt={displayName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Stock / Tag Badge */}
                      {prod.featured && (
                        <span
                          className="absolute top-2.5 left-2.5 text-[10px] font-bold text-white px-2 py-0.5 rounded-full uppercase shadow-sm"
                          style={{ backgroundColor: theme.palette.primary }}
                        >
                          {t.common.active}
                        </span>
                      )}

                      <button
                        onClick={() => setQuickViewProduct(prod)}
                        className="absolute bottom-2.5 right-2.5 bg-zinc-950/80 hover:bg-zinc-950 text-white p-2 rounded-xl text-xs backdrop-blur-sm opacity-0 group-hover:opacity-100 transition shadow-md"
                        title={t.storefront.quickView}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-[11px] opacity-70 mb-1">
                          <span className="font-semibold uppercase">{prod.category}</span>
                          {reviewsPlugin && (
                            <span className="flex items-center gap-1 text-amber-500 font-bold">
                              <Star className="w-3 h-3 fill-amber-500" />
                              4.9
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-sm leading-snug line-clamp-1">{displayName}</h3>
                        <p className="text-xs opacity-70 mt-1 line-clamp-2 leading-relaxed">
                          {displayDesc}
                        </p>
                      </div>

                      {/* Price & Add To Cart */}
                      <div
                        className="pt-3 border-t flex items-center justify-between"
                        style={{ borderColor: `${theme.palette.secondary}20` }}
                      >
                        <div>
                          <span className="text-base font-extrabold font-mono">
                            {store.currencySymbol}
                            {prod.price.toFixed(2)}
                          </span>
                          {prod.compareAtPrice && (
                            <span className="text-xs opacity-50 line-through ml-1.5 font-normal">
                              {store.currencySymbol}
                              {prod.compareAtPrice.toFixed(2)}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => addToCart(prod)}
                          className="p-2 rounded-xl text-white font-bold text-xs transition transform active:scale-95 shadow-sm hover:opacity-90 flex items-center gap-1 px-3"
                          style={{ backgroundColor: theme.palette.primary }}
                          title={t.storefront.addToCart}
                        >
                          <Plus className="w-4 h-4" />
                          <span>{t.storefront.addToCart}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}

        {/* VIEW 2: BLOG */}
        {viewSection === 'blog' && (
          blogPosts.length === 0 ? (
            <div className="text-center py-16 opacity-60 text-sm space-y-2">
              <BookOpen className="w-8 h-8 opacity-40 mx-auto" />
              <p>No hay artículos publicados en el blog por el momento.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedBlogPost(post)}
                  className="group rounded-2xl overflow-hidden border transition flex flex-col justify-between cursor-pointer hover:shadow-xl"
                  style={{
                    backgroundColor: theme.palette.surface,
                    borderColor: `${theme.palette.secondary}30`,
                  }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span
                      className="absolute top-3 left-3 text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full shadow"
                      style={{ backgroundColor: theme.palette.primary }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-[11px] opacity-60">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <h3 className="text-base font-bold leading-snug group-hover:opacity-80 transition line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs opacity-75 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div
                      className="pt-3 border-t flex items-center justify-between text-xs font-bold"
                      style={{
                        borderColor: `${theme.palette.secondary}20`,
                        color: theme.palette.primary,
                      }}
                    >
                      <span>{t.storefront.readMore} →</span>
                      <span className="text-[11px] opacity-60 font-normal font-mono">
                        {post.views || 1} lecturas
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* VIEW 3: AUCTIONS (FENIX SUBASTAS) */}
        {viewSection === 'auctions' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Gavel className="w-5 h-5 text-amber-500" />
                  {t.storefront.activeAuctions}
                </h3>
                <p className="text-xs opacity-70">
                  Participa en pujas en tiempo real con adjudicación automática.
                </p>
              </div>
            </div>

            {auctions.length === 0 ? (
              <div className="text-center py-16 opacity-60 text-sm">
                No hay lotes en subasta actualmente.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {auctions.map((auc) => (
                  <div
                    key={auc.id}
                    className="rounded-2xl border overflow-hidden transition hover:shadow-xl flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.palette.surface,
                      borderColor: `${theme.palette.secondary}30`,
                    }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={auc.imageUrl}
                        alt={auc.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1 shadow">
                        <Flame className="w-3 h-3" />
                        {auc.status}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between text-xs opacity-70 mb-1">
                          <span className="font-semibold">{auc.category}</span>
                          <span>{auc.totalBids || 0} pujas</span>
                        </div>
                        <h4 className="font-bold text-base line-clamp-1">{auc.title}</h4>
                        <p className="text-xs opacity-75 mt-1 line-clamp-2">{auc.description}</p>
                      </div>

                      <div
                        className="p-3 rounded-xl border flex items-center justify-between"
                        style={{ borderColor: `${theme.palette.secondary}30` }}
                      >
                        <div>
                          <span className="text-[10px] uppercase font-bold opacity-70 block">
                            {t.storefront.currentBid}
                          </span>
                          <span className="text-lg font-black font-mono text-amber-500">
                            {store.currencySymbol}{auc.currentBid.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setActiveAuctionBid(auc);
                            setBidAmount(auc.currentBid + auc.minIncrement);
                          }}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow transition"
                        >
                          {t.storefront.placeBid}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: REAL ESTATE (FENIX INMOBILIARIA) */}
        {viewSection === 'real_estate' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-500" />
                {t.storefront.propertiesForSale}
              </h3>
              <p className="text-xs opacity-70">
                Catálogo de inmuebles exclusivos, villas y locales comerciales.
              </p>
            </div>

            {properties.length === 0 ? (
              <div className="text-center py-16 opacity-60 text-sm">
                No hay inmuebles publicados actualmente.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((prop) => (
                  <div
                    key={prop.id}
                    className="rounded-2xl border overflow-hidden transition hover:shadow-xl flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.palette.surface,
                      borderColor: `${theme.palette.secondary}30`,
                    }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={prop.imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase shadow">
                        {prop.operation === 'sale' ? 'Venta' : 'Alquiler'}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-xs opacity-70 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-red-400" />
                          {prop.location}
                        </p>
                        <h4 className="font-bold text-base mt-1 line-clamp-1">{prop.title}</h4>

                        {/* Features chips */}
                        <div className="flex items-center gap-3 text-xs opacity-80 mt-3">
                          {prop.bedrooms && (
                            <span className="flex items-center gap-1">
                              <Bed className="w-3.5 h-3.5" />
                              {prop.bedrooms} hab.
                            </span>
                          )}
                          {prop.bathrooms && (
                            <span className="flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5" />
                              {prop.bathrooms} baños
                            </span>
                          )}
                          {prop.areaM2 && (
                            <span className="flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5" />
                              {prop.areaM2} m²
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className="pt-3 border-t flex items-center justify-between"
                        style={{ borderColor: `${theme.palette.secondary}30` }}
                      >
                        <span className="text-lg font-extrabold font-mono text-blue-500">
                          {store.currencySymbol}{prop.price.toLocaleString()}
                        </span>

                        <a
                          href={`https://wa.me/${store.whatsappNumber?.replace(/\D/g, '') || '34600000000'}?text=${encodeURIComponent(
                            `Hola, me interesa información sobre la propiedad: ${prop.title}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{t.storefront.contactAgent}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 5: CLASSIFIEDS (FENIX ANUNCIOS) */}
        {viewSection === 'classifieds' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-purple-500" />
                {t.storefront.classifiedAds}
              </h3>
              <p className="text-xs opacity-70">
                Portal de anuncios clasificados directos entre usuarios.
              </p>
            </div>

            {classifieds.length === 0 ? (
              <div className="text-center py-16 opacity-60 text-sm">
                No hay clasificados publicados en este momento.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {classifieds.map((ad) => (
                  <div
                    key={ad.id}
                    className="rounded-2xl border overflow-hidden transition hover:shadow-xl flex flex-col justify-between"
                    style={{
                      backgroundColor: theme.palette.surface,
                      borderColor: `${theme.palette.secondary}30`,
                    }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase shadow">
                        {ad.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between text-xs opacity-70 mb-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-red-400" />
                            {ad.location}
                          </span>
                          <span>{t.storefront.seller}: {ad.contactName}</span>
                        </div>
                        <h4 className="font-bold text-base line-clamp-1">{ad.title}</h4>
                        <p className="text-xs opacity-75 mt-1 line-clamp-2">{ad.description}</p>
                      </div>

                      <div
                        className="pt-3 border-t flex items-center justify-between"
                        style={{ borderColor: `${theme.palette.secondary}30` }}
                      >
                        <span className="text-lg font-extrabold font-mono text-purple-500">
                          {store.currencySymbol}{ad.price.toFixed(2)}
                        </span>

                        <a
                          href={`https://wa.me/${(ad.contactWhatsapp || ad.contactPhone || '34600000000').replace(/\D/g, '')}?text=${encodeURIComponent(
                            `Hola ${ad.contactName}, vi tu anuncio "${ad.title}" en ${store.name}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Contactar</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Place Bid Modal for Auctions */}
      {activeAuctionBid && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm animate-fadeIn">
          <div
            className="rounded-2xl max-w-md w-full border shadow-2xl p-6 relative"
            style={{
              backgroundColor: theme.palette.surface,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          >
            <button
              onClick={() => setActiveAuctionBid(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg opacity-60 hover:opacity-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
              <Gavel className="w-5 h-5 text-amber-500" />
              {t.storefront.placeBid}
            </h3>

            <p className="text-xs opacity-80 mb-4 font-semibold">{activeAuctionBid.title}</p>

            {bidSuccess ? (
              <div className="p-4 bg-emerald-950/80 border border-emerald-800 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {bidSuccess}
              </div>
            ) : (
              <form onSubmit={handlePlaceBidSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">{t.storefront.fullName}</label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre o alias"
                    value={bidderName}
                    onChange={(e) => setBidderName(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none"
                    style={{
                      backgroundColor: theme.palette.background,
                      borderColor: `${theme.palette.secondary}40`,
                      color: theme.palette.text,
                    }}
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Monto de la Puja ({store.currencySymbol}) - Mínimo: {store.currencySymbol}
                    {(activeAuctionBid.currentBid + activeAuctionBid.minIncrement).toFixed(2)}
                  </label>
                  <input
                    type="number"
                    required
                    min={activeAuctionBid.currentBid + activeAuctionBid.minIncrement}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(Number(e.target.value))}
                    className="w-full border rounded-lg px-3 py-2 font-mono font-bold text-base focus:outline-none"
                    style={{
                      backgroundColor: theme.palette.background,
                      borderColor: `${theme.palette.secondary}40`,
                      color: theme.palette.text,
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-lg transition"
                >
                  Confirmar Puja Oficial
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Blog Post Reader Modal */}
      {selectedBlogPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm animate-fadeIn overflow-y-auto">
          <div
            className="rounded-2xl max-w-2xl w-full border shadow-2xl p-6 sm:p-8 relative my-8"
            style={{
              backgroundColor: theme.palette.surface,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          >
            <button
              onClick={() => setSelectedBlogPost(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg opacity-60 hover:opacity-100 bg-zinc-900/40"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <span
                className="inline-block text-[11px] font-bold text-white px-2.5 py-0.5 rounded-full uppercase"
                style={{ backgroundColor: theme.palette.primary }}
              >
                {selectedBlogPost.category}
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {selectedBlogPost.title}
              </h2>

              <div
                className="flex items-center gap-4 text-xs opacity-60 border-b pb-3"
                style={{ borderColor: `${theme.palette.secondary}20` }}
              >
                <span className="flex items-center gap-1 font-semibold">
                  <User className="w-3.5 h-3.5" />
                  {selectedBlogPost.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(
                    selectedBlogPost.publishedAt || selectedBlogPost.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>

              {selectedBlogPost.coverImage && (
                <img
                  src={selectedBlogPost.coverImage}
                  alt={selectedBlogPost.title}
                  className="w-full aspect-video object-cover rounded-xl border"
                  style={{ borderColor: `${theme.palette.secondary}20` }}
                />
              )}

              <div className="prose text-xs sm:text-sm opacity-90 leading-relaxed whitespace-pre-line py-2">
                {selectedBlogPost.content}
              </div>

              {selectedBlogPost.tags && selectedBlogPost.tags.length > 0 && (
                <div
                  className="flex flex-wrap items-center gap-1.5 pt-3 border-t"
                  style={{ borderColor: `${theme.palette.secondary}20` }}
                >
                  <span className="text-[11px] opacity-60 mr-1">Etiquetas:</span>
                  {selectedBlogPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-md opacity-80 border"
                      style={{ borderColor: `${theme.palette.secondary}40` }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Widget */}
      {whatsappPlugin && (
        <a
          href={`https://wa.me/${whatsappPlugin.config?.phone || store.whatsappNumber || '+34600000000'}?text=${encodeURIComponent(
            whatsappPlugin.config?.greetingMessage || `Hola! Estoy interesado en productos de ${store.name}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-xs transition transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Chat</span>
        </a>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
          <div
            className="rounded-2xl max-w-xl w-full overflow-hidden border shadow-2xl p-6 relative"
            style={{
              backgroundColor: theme.palette.surface,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 p-1 rounded-lg opacity-60 hover:opacity-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <img
                src={quickViewProduct.imageUrl}
                alt={quickViewProduct.name}
                className="w-full aspect-square object-cover rounded-xl border"
                style={{ borderColor: `${theme.palette.secondary}30` }}
              />

              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase opacity-70">
                  {quickViewProduct.category} • SKU: {quickViewProduct.sku}
                </span>

                <h3 className="text-xl font-bold">
                  {getTrans(quickViewProduct.id, 'name', quickViewProduct.name)}
                </h3>

                <p className="text-xs opacity-80 leading-relaxed">
                  {getTrans(quickViewProduct.id, 'description', quickViewProduct.description)}
                </p>

                <div className="text-2xl font-extrabold font-mono">
                  {store.currencySymbol}
                  {quickViewProduct.price.toFixed(2)}
                </div>

                <button
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-xs text-white transition transform active:scale-95 shadow-md flex items-center justify-center gap-2"
                  style={{ backgroundColor: theme.palette.primary }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {t.storefront.addToCart}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/70 backdrop-blur-sm animate-fadeIn">
          <div
            className="w-full max-w-md h-full flex flex-col justify-between border-l shadow-2xl animate-slideLeft"
            style={{
              backgroundColor: theme.palette.surface,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          >
            {/* Cart Header */}
            <div
              className="p-5 border-b flex items-center justify-between"
              style={{ borderColor: `${theme.palette.secondary}30` }}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" style={{ color: theme.palette.primary }} />
                <h3 className="font-bold text-base">{t.storefront.cart}</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-1 opacity-70 hover:opacity-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div
              className="p-5 flex-1 overflow-y-auto divide-y"
              style={{ borderColor: `${theme.palette.secondary}20` }}
            >
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-60 text-xs space-y-2">
                  <ShoppingBag className="w-10 h-10 mx-auto opacity-40 stroke-1" />
                  <p>Tu carrito está actualmente vacío.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="py-4 flex items-center gap-3">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-14 h-14 rounded-lg object-cover border"
                      style={{ borderColor: `${theme.palette.secondary}30` }}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold truncate">
                        {getTrans(item.product.id, 'name', item.product.name)}
                      </h4>
                      <p className="text-xs font-mono opacity-80 mt-0.5">
                        {store.currencySymbol}
                        {item.product.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="w-6 h-6 rounded border flex items-center justify-center opacity-75 hover:opacity-100 text-xs"
                          style={{ borderColor: `${theme.palette.secondary}40` }}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold font-mono px-1">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="w-6 h-6 rounded border flex items-center justify-center opacity-75 hover:opacity-100 text-xs"
                          style={{ borderColor: `${theme.palette.secondary}40` }}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-mono font-bold">
                        {store.currencySymbol}
                        {(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-400 p-1 mt-2 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div
                className="p-5 border-t space-y-4"
                style={{ borderColor: `${theme.palette.secondary}30` }}
              >
                {/* Coupon input */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Cupón (ej. FENIX10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 text-xs border rounded-lg px-3 py-1.5 uppercase font-mono focus:outline-none"
                    style={{
                      backgroundColor: theme.palette.background,
                      borderColor: `${theme.palette.secondary}40`,
                      color: theme.palette.text,
                    }}
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-bold rounded-lg text-white"
                    style={{ backgroundColor: theme.palette.primary }}
                  >
                    {t.storefront.apply}
                  </button>
                </form>

                {appliedCoupon && (
                  <div className="text-[11px] text-emerald-500 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Cupón 10% aplicado: {appliedCoupon}
                  </div>
                )}
                {couponError && <div className="text-[11px] text-red-500">{couponError}</div>}

                {/* Totals */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between opacity-80">
                    <span>{t.storefront.subtotal}:</span>
                    <span className="font-mono">
                      {store.currencySymbol}
                      {subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between opacity-80">
                    <span>
                      {t.storefront.taxes} ({store.taxRatePercent}%):
                    </span>
                    <span className="font-mono">
                      {store.currencySymbol}
                      {taxAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between opacity-80">
                    <span>{t.storefront.shipping}:</span>
                    <span className="font-mono">
                      {shippingAmount === 0
                        ? t.storefront.freeShipping
                        : `${store.currencySymbol}${shippingAmount.toFixed(2)}`}
                    </span>
                  </div>
                  <div
                    className="flex justify-between font-bold text-base pt-2 border-t"
                    style={{ borderColor: `${theme.palette.secondary}30` }}
                  >
                    <span>{t.storefront.total}:</span>
                    <span className="font-mono" style={{ color: theme.palette.primary }}>
                      {store.currencySymbol}
                      {totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3 rounded-xl font-bold text-xs text-white transition transform active:scale-95 shadow-lg flex items-center justify-center gap-2"
                  style={{ backgroundColor: theme.palette.primary }}
                >
                  <span>{t.storefront.checkout}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
          <div
            className="rounded-2xl max-w-lg w-full overflow-hidden border shadow-2xl p-6 relative"
            style={{
              backgroundColor: theme.palette.surface,
              borderColor: `${theme.palette.secondary}40`,
              color: theme.palette.text,
            }}
          >
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg opacity-60 hover:opacity-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold flex items-center gap-2">
              <CreditCard className="w-5 h-5" style={{ color: theme.palette.primary }} />
              {t.storefront.checkoutTitle} ({store.name})
            </h3>

            <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">{t.storefront.fullName} *</label>
                <input
                  type="text"
                  required
                  placeholder="Carlos Mendoza"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none"
                  style={{
                    backgroundColor: theme.palette.background,
                    borderColor: `${theme.palette.secondary}40`,
                    color: theme.palette.text,
                  }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">{t.storefront.email} *</label>
                  <input
                    type="email"
                    required
                    placeholder="carlos@gmail.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none"
                    style={{
                      backgroundColor: theme.palette.background,
                      borderColor: `${theme.palette.secondary}40`,
                      color: theme.palette.text,
                    }}
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">{t.storefront.phone}</label>
                  <input
                    type="tel"
                    placeholder="+34611223344"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none font-mono"
                    style={{
                      backgroundColor: theme.palette.background,
                      borderColor: `${theme.palette.secondary}40`,
                      color: theme.palette.text,
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">{t.storefront.shippingAddress} *</label>
                <input
                  type="text"
                  required
                  placeholder="Calle Gran Vía 45, 3ºB, Madrid"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none"
                  style={{
                    backgroundColor: theme.palette.background,
                    borderColor: `${theme.palette.secondary}40`,
                    color: theme.palette.text,
                  }}
                />
              </div>

              {/* Order summary row */}
              <div
                className="p-3 rounded-xl border space-y-1"
                style={{ borderColor: `${theme.palette.secondary}30` }}
              >
                <div className="flex justify-between font-semibold">
                  <span>
                    {t.storefront.total} ({cart.length} artículos):
                  </span>
                  <span className="font-mono font-bold" style={{ color: theme.palette.primary }}>
                    {store.currencySymbol}
                    {totalAmount.toFixed(2)}
                  </span>
                </div>
                <p className="text-[10px] opacity-70">
                  Tenant ID: {store.id} • SSL 256-bit Encrypted
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmittingOrder}
                className="w-full py-3 rounded-xl font-bold text-xs text-white transition transform active:scale-95 shadow-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: theme.palette.primary }}
              >
                {isSubmittingOrder ? (
                  'Confirmando pedido...'
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    {t.storefront.placeOrder} ({store.currencySymbol}
                    {totalAmount.toFixed(2)})
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Success Confirmation Banner */}
      {orderSuccessData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 text-white rounded-2xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-white">{t.storefront.orderSuccess}</h3>
            <p className="text-xs text-zinc-300">
              {t.storefront.orderNumber}:{' '}
              <strong className="text-amber-400 font-mono">#{orderSuccessData.orderNumber}</strong>.
            </p>

            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-xs text-left space-y-1 text-zinc-400 font-mono">
              <div>
                Total: {store.currencySymbol}
                {orderSuccessData.totalAmount?.toFixed(2)} {orderSuccessData.currency}
              </div>
              <div>Tenant ID: {orderSuccessData.storeId}</div>
              <div>Estado: Pagado / En preparación</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setOrderSuccessData(null)}
                className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs rounded-xl"
              >
                Seguir Comprando
              </button>
              <button
                onClick={() => {
                  setOrderSuccessData(null);
                  onGoToPadmin();
                }}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5"
              >
                <Layers className="w-4 h-4" />
                Ver en /padmin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
