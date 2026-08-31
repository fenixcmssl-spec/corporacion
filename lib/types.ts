export interface LicensePlan {
  id: string;
  name: string;
  slug: 'starter' | 'growth' | 'enterprise';
  tagline: string;
  badge?: string;
  isPopular?: boolean;
  priceMonthly: number;
  priceYearly: number;
  discountPercent: number; // Discount applied by Super Admin
  promoCode?: string;
  features: string[];
  maxProducts: number;
  maxLanguages: number;
  customDomainIncluded: boolean;
  blogEnabled: boolean;
  aiEnabled: boolean;
  prioritySupport: boolean;
  active: boolean;
}

export interface License {
  id: string;
  licenseKey: string; // e.g. FX-9481-PRO-A3
  storeId: string;
  planId: string;
  planSlug: 'starter' | 'growth' | 'enterprise';
  planName: string;
  customerName: string; // Nombre y Apellido del cliente (o empresa)
  companyName?: string; // Nombre de la empresa (opcional si es corporativo)
  customerEmail: string;
  customerPhone?: string;
  // Campos de dirección requeridos
  address: string; // Dirección completa (calle, vía, etc.)
  streetNumber: string; // Campo número (nº de portal/edificio/piso)
  postalCode: string; // Campo código postal
  province: string; // Campo provincia / región
  country: string; // Campo país
  // 3 campos de dominio (donde el cliente pone 3 opciones de dominio de los cuales registraremos 1)
  domainOption1: string; // Opción de dominio 1 (Principal)
  domainOption2: string; // Opción de dominio 2 (Alternativa)
  domainOption3: string; // Opción de dominio 3 (Alternativa)
  registeredDomain?: string; // Dominio final seleccionado y registrado
  customerDomain: string;
  // Precios y Descuentos
  priceMonthly: number; // Precio mensual de la licencia
  priceYearly: number; // Precio anual de la licencia
  discountPercent: number; // Porcentaje de descuento fijado
  status: 'active' | 'expired' | 'suspended' | 'trial';
  billingCycle: 'monthly' | 'yearly';
  amountPaid: number;
  discountAppliedPercent: number;
  promoCodeUsed?: string;
  issuedAt: string;
  expiresAt: string;
  autoRenew: boolean;
}

export interface BlogPost {
  id: string;
  storeId: string; // Mandatory tenant isolation key
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  category: string;
  tags: string[];
  status: 'published' | 'draft';
  views: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  customDomain?: string;
  ownerEmail: string;
  plan: 'starter' | 'growth' | 'enterprise';
  licenseKey?: string;
  licenseStatus?: 'active' | 'expired' | 'suspended' | 'trial';
  licenseExpiresAt?: string;
  currency: string;
  currencySymbol: string;
  defaultLanguage: string;
  adminLanguage?: string; // Backoffice UI language (es, en, it, fr, de, pt)
  supportedLangs: string[];
  logoUrl?: string;
  description?: string;
  bannerText?: string;
  primaryColor: string;
  activeThemeId: string;
  createdAt: string;
  updatedAt: string;
  taxRatePercent: number;
  shippingCost: number;
  freeShippingMin: number;
  whatsappNumber?: string;
  seoTitle?: string;
  seoDescription?: string;
  analyticsId?: string;
  blogEnabled?: boolean;
}

export interface Product {
  id: string;
  storeId: string; // Mandatory tenant isolation key
  sku: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  imageUrl: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId?: string;
  productName: string;
  price: number;
  quantity: number;
  subtotal: number;
  imageUrl?: string;
}

export interface Order {
  id: string;
  storeId: string; // Mandatory tenant isolation key
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  totalAmount: number;
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'failed';
  paymentMethod: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface Category {
  id: string;
  storeId: string;
  name: string;
  slug: string;
  imageUrl?: string;
  productCount?: number;
}

export interface StorePlugin {
  id: string;
  storeId: string;
  pluginKey: 'ai_seo' | 'whatsapp_chat' | 'stripe_gateway' | 'pixel_tracker' | 'multilingual' | 'reviews' | 'coupons';
  name: string;
  description: string;
  icon: string;
  category: 'Marketing' | 'Sales' | 'AI & SEO' | 'Localization' | 'Payments';
  enabled: boolean;
  config: Record<string, any>;
  version: string;
}

export interface StoreTranslation {
  id: string;
  storeId: string;
  entityType: 'product' | 'category' | 'ui' | 'general';
  entityId: string;
  lang: string; // es, en, it, fr, de, etc.
  field: string;
  translatedText: string;
}

export interface StoreTheme {
  id: string;
  name: string;
  description: string;
  previewImage?: string;
  fontFamily: string;
  headerStyle: 'minimal' | 'centered' | 'bold' | 'floating' | 'sticky' | 'transparent';
  cardStyle: 'rounded' | 'sharp' | 'bordered' | 'elevated' | 'minimal';
  palette: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    accent?: string;
  };
}

export interface ServerCommandBinomio {
  id: string;
  stepNumber: number;
  title: string;
  category: 'Prisma' | 'NextJS Route' | 'PM2 Ops' | 'Security Tenant' | 'Nginx Multi-Domain';
  injectionCommand: string;
  verificationCommand: string;
  recommendedAiModel: 'Gemini 3.1 Pro' | 'Gemini 3.6 Flash' | 'Gemini 3.5 Flash Lite';
  modelJustification: string;
  status: 'verified' | 'ready' | 'running';
  outputSample: string;
}

export interface AuctionItem {
  id: string;
  storeId: string;
  title: string;
  description: string;
  startingPrice: number;
  currentBid: number;
  reservePrice?: number;
  minIncrement: number;
  totalBids: number;
  category: string;
  imageUrl: string;
  status: 'active' | 'upcoming' | 'ended' | 'sold';
  endsAt: string;
  bidsHistory: Array<{
    id: string;
    bidderName: string;
    amount: number;
    timestamp: string;
  }>;
  createdAt: string;
}

export interface PropertyItem {
  id: string;
  storeId: string;
  title: string;
  description: string;
  type: 'apartment' | 'house' | 'penthouse' | 'commercial' | 'villa' | 'land';
  operation: 'sale' | 'rent';
  price: number;
  currency: string;
  areaM2: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpots?: number;
  location: string;
  address: string;
  imageUrl: string;
  galleryUrls?: string[];
  amenities: string[];
  featured: boolean;
  status: 'available' | 'reserved' | 'sold' | 'rented';
  virtualTourUrl?: string;
  createdAt: string;
}

export interface ClassifiedAd {
  id: string;
  storeId: string;
  title: string;
  description: string;
  category: 'Motor & Vehículos' | 'Tecnología & Móviles' | 'Hogar & Muebles' | 'Moda & Accesorios' | 'Empleo & Servicios' | 'Otros';
  price: number;
  currency: string;
  condition: 'new' | 'like_new' | 'used' | 'not_applicable';
  location: string;
  imageUrl: string;
  contactName: string;
  contactPhone: string;
  contactWhatsapp: string;
  status: 'active' | 'paused' | 'sold';
  views: number;
  featured: boolean;
  createdAt: string;
}
