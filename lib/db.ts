import {
  Store,
  Product,
  Order,
  Category,
  StorePlugin,
  StoreTranslation,
  StoreTheme,
  LicensePlan,
  License,
  BlogPost,
  AuctionItem,
  PropertyItem,
  ClassifiedAd,
} from './types';

// Default License Plans configured by Super Administrator
export const INITIAL_LICENSE_PLANS: LicensePlan[] = [
  {
    id: 'plan_starter',
    name: 'Starter Tienda & Blog',
    slug: 'starter',
    tagline: 'Ideal para emprendedores y pequeños negocios que inician su presencia online.',
    badge: 'Plan Inicial',
    priceMonthly: 19.00,
    priceYearly: 180.00,
    discountPercent: 15,
    promoCode: 'STARTER15',
    maxProducts: 50,
    maxLanguages: 2,
    customDomainIncluded: true,
    blogEnabled: true,
    aiEnabled: true,
    prioritySupport: false,
    active: true,
    features: [
      'Tienda online hasta 50 productos',
      'Blog integrado con editor visual',
      'Multi-idioma (2 idiomas con IA)',
      'Conexión de dominio propio (CNAME)',
      'Panel Fenix /padmin simplificado',
      'Pasarela Stripe y pedidos WhatsApp',
      'Certificado SSL automático',
    ],
  },
  {
    id: 'plan_growth',
    name: 'Growth Pro Multi-Store & AI',
    slug: 'growth',
    tagline: 'Para marcas en crecimiento que buscan máxima velocidad, SEO y multilingüe total.',
    badge: 'Más Vendido 🔥',
    priceMonthly: 49.00,
    priceYearly: 460.00,
    discountPercent: 25,
    promoCode: 'PRO25',
    maxProducts: 500,
    maxLanguages: 5,
    customDomainIncluded: true,
    blogEnabled: true,
    aiEnabled: true,
    prioritySupport: true,
    active: true,
    features: [
      'Tienda online hasta 500 productos',
      'Blog ilimitado + Redactor IA de artículos',
      'Multi-idioma (hasta 5 idiomas con IA)',
      'Multidominio propio personalizado',
      'Todos los plugins oficiales activos',
      'Asistente de ventas con IA integrado',
      'Recuperación de carritos y cupones',
      'Soporte técnico prioritario 24/7',
    ],
  },
  {
    id: 'plan_enterprise',
    name: 'Enterprise Ultimate SaaS',
    slug: 'enterprise',
    tagline: 'Para corporaciones, agencias y tiendas con alto volumen de transacciones.',
    badge: 'Sin Límites ⚡',
    priceMonthly: 99.00,
    priceYearly: 920.00,
    discountPercent: 30,
    promoCode: 'VIPENTERPRISE',
    maxProducts: 99999,
    maxLanguages: 20,
    customDomainIncluded: true,
    blogEnabled: true,
    aiEnabled: true,
    prioritySupport: true,
    active: true,
    features: [
      'Productos y ventas 100% ilimitados',
      'Blog corporativo multi-autor',
      'Multi-idioma ilimitado con traducción 1-clic',
      'Infraestructura dedicada y CDN global',
      'Acceso a terminal y API REST completa',
      'Aislamiento estricto de base de datos',
      'Gerente de cuenta técnico dedicado',
      'SLA de disponibilidad garantizada 99.99%',
    ],
  },
];

export const INITIAL_LICENSES: License[] = [
  {
    id: 'lic_nordic_01',
    licenseKey: 'FX-8291-NORDIC-PRO',
    storeId: 'store_nordic_01',
    planId: 'plan_growth',
    planSlug: 'growth',
    planName: 'Growth Pro Multi-Store & AI',
    customerName: 'Erik Lindqvist',
    companyName: 'Nordic Living Design ApS',
    customerEmail: 'erik@nordicliving.eu',
    customerPhone: '+45 20 12 34 56',
    address: 'Østergade (Zona Peatonal)',
    streetNumber: '42, 4º Planta',
    postalCode: '1100',
    province: 'Hovedstaden / Copenhague',
    country: 'Dinamarca (DK)',
    domainOption1: 'nordicliving.store',
    domainOption2: 'nordicliving.eu',
    domainOption3: 'nordicdesign.shop',
    registeredDomain: 'nordicliving.store',
    customerDomain: 'nordicliving.store',
    priceMonthly: 49.00,
    priceYearly: 460.00,
    discountPercent: 25,
    status: 'active',
    billingCycle: 'yearly',
    amountPaid: 345.00,
    discountAppliedPercent: 25,
    promoCodeUsed: 'PRO25',
    issuedAt: '2026-01-15T10:00:00Z',
    expiresAt: '2027-01-15T10:00:00Z',
    autoRenew: true,
  },
  {
    id: 'lic_tokyo_02',
    licenseKey: 'FX-9912-TOKYO-ENT',
    storeId: 'store_tokyo_02',
    planId: 'plan_enterprise',
    planSlug: 'enterprise',
    planName: 'Enterprise Ultimate SaaS',
    customerName: 'Kenji Sato',
    companyName: 'Tokyo Cyber Tech K.K.',
    customerEmail: 'kenji@tokyocyber.tech',
    customerPhone: '+81 90 1234 5678',
    address: 'Sotokanda, Chiyoda-ku (Akihabara)',
    streetNumber: '3-12-8, Tech Tower 14F',
    postalCode: '101-0021',
    province: 'Tokio',
    country: 'Japón (JP)',
    domainOption1: 'tokyocyber.tech',
    domainOption2: 'tokyotech.io',
    domainOption3: 'akibagear.com',
    registeredDomain: 'tokyotech.io',
    customerDomain: 'tokyotech.io',
    priceMonthly: 99.00,
    priceYearly: 920.00,
    discountPercent: 30,
    status: 'active',
    billingCycle: 'yearly',
    amountPaid: 644.00,
    discountAppliedPercent: 30,
    promoCodeUsed: 'VIPENTERPRISE',
    issuedAt: '2026-02-10T08:30:00Z',
    expiresAt: '2027-02-10T08:30:00Z',
    autoRenew: true,
  },
  {
    id: 'lic_milano_03',
    licenseKey: 'FX-4421-MILANO-PRO',
    storeId: 'store_milano_03',
    planId: 'plan_growth',
    planSlug: 'growth',
    planName: 'Growth Pro Multi-Store & AI',
    customerName: 'Matteo Rossi',
    companyName: 'Atelier Milano S.r.l.',
    customerEmail: 'matteo@ateliermilano.it',
    customerPhone: '+39 02 1234567',
    address: 'Via Monte Napoleone (Quadrilatero)',
    streetNumber: '8, Piano 2',
    postalCode: '20121',
    province: 'Milán (MI)',
    country: 'Italia (IT)',
    domainOption1: 'ateliermilano.it',
    domainOption2: 'ateliersartoria.eu',
    domainOption3: 'milanoleather.store',
    registeredDomain: 'ateliermilano.it',
    customerDomain: 'ateliermilano.it',
    priceMonthly: 49.00,
    priceYearly: 460.00,
    discountPercent: 25,
    status: 'active',
    billingCycle: 'monthly',
    amountPaid: 36.75,
    discountAppliedPercent: 25,
    promoCodeUsed: 'PRO25',
    issuedAt: '2026-03-01T14:00:00Z',
    expiresAt: '2026-09-01T14:00:00Z',
    autoRenew: true,
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  // Nordic Living Store Blog
  {
    id: 'post_nordic_01',
    storeId: 'store_nordic_01',
    title: '5 Tendencias de Diseño Nórdico para Transformar tu Hogar en 2026',
    slug: 'tendencias-diseno-nordico-2026',
    excerpt: 'Descubre cómo la madera de roble natural, las líneas minimalistas y la luz cálida crean ambientes serenos y acogedores.',
    content: `El diseño nórdico contemporáneo no es solo una cuestión de estética; es una filosofía de vida centrada en el bienestar, la sostenibilidad y la serenidad.

### 1. Iluminación Escultórica y Luz Cálida (2700K)
La luz en los países escandinavos es sagrada. En 2026 vemos un retorno a pantallas de vidrio opalino y latón cepillado que dispersan una luz suave y envolvente.

### 2. Maderas Nobles con Textura Táctil
El roble blanco aceitado y el fresno natural son los grandes protagonistas. Se busca la veta viva y las terminaciones mates que invitan al contacto.

### 3. Paletas Neutras con Acentos Terrosos
El blanco puro da paso al beige arena, arcilla suave y tonos avena, creando una atmósfera mucho más acogedora (Hygge).`,
    coverImage: 'https://picsum.photos/seed/nordic-blog-1/1000/600',
    author: 'Astrid Holm',
    category: 'Diseño de Interiores',
    tags: ['nordic', 'decoración', 'minimalismo', 'tendencias'],
    status: 'published',
    views: 428,
    publishedAt: '2026-07-15T09:00:00Z',
    createdAt: '2026-07-15T09:00:00Z',
    updatedAt: '2026-08-10T12:00:00Z',
  },
  {
    id: 'post_nordic_02',
    storeId: 'store_nordic_01',
    title: 'Guía Práctica: Mantenimiento y Cuidado de Muebles de Madera Maciza',
    slug: 'guia-mantenimiento-madera-maciza',
    excerpt: 'Consejos profesionales para preservar el color, textura y durabilidad de tus mesas y sillones de roble por generaciones.',
    content: `La madera maciza es un material vivo que respira y evoluciona con el paso del tiempo. Sigue estas sencillas pautas para mantener tus muebles impecables:

- **Aceitado Anual:** Aplica una fina capa de aceite mineral o de linaza cada 6-12 meses.
- **Evita la Luz Solar Directa:** La exposición constante a rayos UV intensos puede alterar el tono natural de la veta.
- **Limpieza Diaria:** Utiliza exclusivamente un paño de microfibra ligeramente humedecido con agua tibia, sin detergentes abrasivos.`,
    coverImage: 'https://picsum.photos/seed/nordic-blog-2/1000/600',
    author: 'Erik Lindqvist',
    category: 'Mantenimiento',
    tags: ['muebles', 'roble', 'cuidados', 'artesanía'],
    status: 'published',
    views: 312,
    publishedAt: '2026-08-01T11:00:00Z',
    createdAt: '2026-08-01T11:00:00Z',
    updatedAt: '2026-08-01T11:00:00Z',
  },
  // Tokyo Cyber Tech Blog
  {
    id: 'post_tokyo_01',
    storeId: 'store_tokyo_02',
    title: 'Switches Mecánicos Ópticos vs Magnéticos: ¿Cuál Elegir para Gaming Profesional?',
    slug: 'switches-opticos-vs-magneticos-guia-2026',
    excerpt: 'Analizamos la latencia de respuesta, el punto de actuación ajustable (Rapid Trigger) y la durabilidad de los nuevos teclados 2026.',
    content: `La velocidad de actuación se ha convertido en el factor decisivo para los jugadores competitivos.

### Switches con Efecto Hall (Magnéticos)
Permiten ajustar el punto de activación milímetro a milímetro desde el software, haciendo posible la técnica de *Rapid Trigger* con reseteo instantáneo.

### Switches Ópticos
Utilizan un haz de luz infrarroja para registrar la pulsación con 0 rebote y cero latencia de debounce.`,
    coverImage: 'https://picsum.photos/seed/tokyo-blog-1/1000/600',
    author: 'Kenji Sato',
    category: 'Hardware & Periféricos',
    tags: ['teclados', 'gaming', 'esports', 'hardware'],
    status: 'published',
    views: 890,
    publishedAt: '2026-08-05T14:30:00Z',
    createdAt: '2026-08-05T14:30:00Z',
    updatedAt: '2026-08-12T16:00:00Z',
  },
  // Milano Atelier Blog
  {
    id: 'post_milano_01',
    storeId: 'store_milano_03',
    title: 'L’Arte della Concia al Vegetale e la Sartoria su Misura a Milano',
    slug: 'arte-concia-vegetale-milano',
    excerpt: 'Un viaggio nell’eccellenza artigianale toscana e nella tradizione sartoriale della capitale della moda.',
    content: `La concia al vegetale è un processo tradizionale che utilizza tannini naturali estratti da cortecce d'albero. Il risultato è una pelle unica che acquista carattere e fascino anno dopo anno.`,
    coverImage: 'https://picsum.photos/seed/milano-blog-1/1000/600',
    author: 'Matteo Rossi',
    category: 'Moda & Artigianato',
    tags: ['pelle', 'artigianato', 'milano', 'lusso'],
    status: 'published',
    views: 654,
    publishedAt: '2026-07-20T10:00:00Z',
    createdAt: '2026-07-20T10:00:00Z',
    updatedAt: '2026-07-20T10:00:00Z',
  },
];

// Default Themes available in FenixCMS
export const SYSTEM_THEMES: StoreTheme[] = [
  {
    id: 'modern-minimal',
    name: 'Nordic Clean (Minimal)',
    description: 'Diseño escandinavo limpio, tipografía espaciosa y micro-animaciones suaves.',
    previewImage: 'https://picsum.photos/seed/nordic-theme/600/400',
    fontFamily: 'sans-serif',
    headerStyle: 'minimal',
    cardStyle: 'bordered',
    palette: {
      primary: '#18181b',
      secondary: '#71717a',
      background: '#fcfcfc',
      surface: '#ffffff',
      text: '#09090b',
      accent: '#3b82f6',
    },
  },
  {
    id: 'luxury-noir',
    name: 'Atelier Milano (Luxury Noir)',
    description: 'Estética de alta costura, acentos dorados y contrastes refinados.',
    previewImage: 'https://picsum.photos/seed/luxury-theme/600/400',
    fontFamily: 'serif',
    headerStyle: 'centered',
    cardStyle: 'elevated',
    palette: {
      primary: '#d97706',
      secondary: '#a1a1aa',
      background: '#121214',
      surface: '#1c1c20',
      text: '#fafafa',
      accent: '#f59e0b',
    },
  },
  {
    id: 'vibrant-tech',
    name: 'Akihabara Tech (Vibrant Cyber)',
    description: 'Para electrónica y gadgets con insignias brillantes y alta conversión.',
    previewImage: 'https://picsum.photos/seed/tech-theme/600/400',
    fontFamily: 'monospace',
    headerStyle: 'bold',
    cardStyle: 'rounded',
    palette: {
      primary: '#6366f1',
      secondary: '#94a3b8',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f8fafc',
      accent: '#06b6d4',
    },
  },
  {
    id: 'artisan-warmth',
    name: 'Toscana Organic (Artisan)',
    description: 'Tonos tierra cálidos, ideal para productos orgánicos, artesanía y gastronomía.',
    previewImage: 'https://picsum.photos/seed/artisan-theme/600/400',
    fontFamily: 'sans-serif',
    headerStyle: 'floating',
    cardStyle: 'rounded',
    palette: {
      primary: '#059669',
      secondary: '#78716c',
      background: '#fafaf9',
      surface: '#ffffff',
      text: '#292524',
      accent: '#d97706',
    },
  },
];

// Initial Seed Data
export const INITIAL_STORES: Store[] = [
  {
    id: 'store_nordic_01',
    name: 'Nordic Living Store',
    slug: 'nordic-living',
    customDomain: 'nordicliving.store',
    ownerEmail: 'erik@nordicliving.eu',
    plan: 'growth',
    currency: 'EUR',
    currencySymbol: '€',
    defaultLanguage: 'es',
    adminLanguage: 'es',
    supportedLangs: ['es', 'en', 'it', 'fr', 'de', 'pt'],
    logoUrl: 'https://picsum.photos/seed/nordic-logo/200/200',
    description: 'Muebles de diseño nórdico minimalista, iluminación artesanal y decoración moderna.',
    bannerText: '🔥 Oferta de Temporada: Envíos gratis en pedidos superiores a 50€',
    primaryColor: '#09090b',
    activeThemeId: 'modern-minimal',
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-08-20T14:30:00Z',
    taxRatePercent: 21.0,
    shippingCost: 4.99,
    freeShippingMin: 50.0,
    whatsappNumber: '+34600112233',
    seoTitle: 'Nordic Living | Muebles de Diseño Escandinavo',
    seoDescription: 'Descubre nuestra colección exclusiva de mobiliario minimalista y lámparas de diseño contemporáneo.',
    analyticsId: 'G-NORDIC889',
  },
  {
    id: 'store_tokyo_02',
    name: 'Tokyo Cyber Tech',
    slug: 'tokyo-tech',
    customDomain: 'tokyotech.io',
    ownerEmail: 'kenji@tokyotech.io',
    plan: 'enterprise',
    currency: 'USD',
    currencySymbol: '$',
    defaultLanguage: 'en',
    adminLanguage: 'en',
    supportedLangs: ['en', 'es', 'it', 'fr', 'de', 'pt'],
    logoUrl: 'https://picsum.photos/seed/tokyo-logo/200/200',
    description: 'Dispositivos de audio audiófilo, teclados mecánicos custom y gadgets de vanguardia.',
    bannerText: '⚡ Fast Worldwide Express Shipping via DHL',
    primaryColor: '#6366f1',
    activeThemeId: 'vibrant-tech',
    createdAt: '2026-02-10T12:00:00Z',
    updatedAt: '2026-08-25T09:15:00Z',
    taxRatePercent: 10.0,
    shippingCost: 8.50,
    freeShippingMin: 100.0,
    whatsappNumber: '+819012345678',
    seoTitle: 'Tokyo Cyber Tech - Premium Mechanical Keyboards & Audio Gear',
    seoDescription: 'High-end tech accessories engineered in Akihabara. Fast international shipping.',
    analyticsId: 'G-TOKYO772',
  },
  {
    id: 'store_milano_03',
    name: 'Atelier Milano Sartoria',
    slug: 'atelier-milano',
    customDomain: 'ateliermilano.it',
    ownerEmail: 'giulia@ateliermilano.it',
    plan: 'enterprise',
    currency: 'EUR',
    currencySymbol: '€',
    defaultLanguage: 'it',
    adminLanguage: 'it',
    supportedLangs: ['it', 'en', 'es', 'fr', 'de', 'pt'],
    logoUrl: 'https://picsum.photos/seed/milano-logo/200/200',
    description: 'Pelletteria e accessori di lusso fatti a mano in Italia con pelle toscana conciata al vegetale.',
    bannerText: '✨ Nuova Collezione Autunno / Inverno 2026 disponibile',
    primaryColor: '#d97706',
    activeThemeId: 'luxury-noir',
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-08-28T16:45:00Z',
    taxRatePercent: 22.0,
    shippingCost: 9.90,
    freeShippingMin: 150.0,
    whatsappNumber: '+39021234567',
    seoTitle: 'Atelier Milano | Sartoria e Pelletteria Italiana di Lusso',
    seoDescription: 'Artigianato italiano d’eccellenza. Giacche in pelle, borse da viaggio e orologi esclusivi.',
    analyticsId: 'G-MILANO991',
  },
];

const INITIAL_PRODUCTS: Product[] = [
  // Nordic Living Store Products (store_nordic_01)
  {
    id: 'prod_nordic_01',
    storeId: 'store_nordic_01',
    sku: 'ND-LMP-001',
    name: 'Lámpara Colgante Vinterglow',
    slug: 'lampara-colgante-vinterglow',
    description: 'Lámpara colgante de latón pulido y pantalla de vidrio soplado opalino. Difusión de luz cálida y acogedora (2700K).',
    price: 89.00,
    compareAtPrice: 119.00,
    stock: 24,
    imageUrl: 'https://picsum.photos/seed/vinterglow-lamp/800/800',
    category: 'Iluminación',
    tags: ['iluminación', 'diseño', 'latón', 'minimalista'],
    featured: true,
    status: 'active',
    createdAt: '2026-06-01T10:00:00Z',
    updatedAt: '2026-08-20T10:00:00Z',
  },
  {
    id: 'prod_nordic_02',
    storeId: 'store_nordic_01',
    sku: 'ND-CH-002',
    name: 'Sillón Lounge Oslo en Roble y Lino',
    slug: 'sillon-lounge-oslo',
    description: 'Estructura en madera maciza de roble blanco aceitado, tapizado en lino belga de alta resistencia.',
    price: 249.00,
    compareAtPrice: 299.00,
    stock: 8,
    imageUrl: 'https://picsum.photos/seed/oslo-chair/800/800',
    category: 'Mobiliario',
    tags: ['silla', 'roble', 'madera', 'living'],
    featured: true,
    status: 'active',
    createdAt: '2026-06-02T11:00:00Z',
    updatedAt: '2026-08-20T11:00:00Z',
  },
  {
    id: 'prod_nordic_03',
    storeId: 'store_nordic_01',
    sku: 'ND-TBL-003',
    name: 'Mesa de Centro Estocolmo',
    slug: 'mesa-centro-estocolmo',
    description: 'Mesa auxiliar orgánica con bordes biselados y patas cilíndricas en fresno natural.',
    price: 135.00,
    stock: 15,
    imageUrl: 'https://picsum.photos/seed/nordic-table/800/800',
    category: 'Mobiliario',
    tags: ['mesa', 'fresno', 'nordic'],
    featured: false,
    status: 'active',
    createdAt: '2026-06-05T14:00:00Z',
    updatedAt: '2026-08-20T14:00:00Z',
  },
  {
    id: 'prod_nordic_04',
    storeId: 'store_nordic_01',
    sku: 'ND-DEC-004',
    name: 'Jarrón de Cerámica Arenisca',
    slug: 'jarron-ceramica-arenisca',
    description: 'Jarrón escultórico modelado a mano con textura táctil mate y esmalte terroso.',
    price: 45.00,
    stock: 42,
    imageUrl: 'https://picsum.photos/seed/nordic-vase/800/800',
    category: 'Decoración',
    tags: ['decoración', 'cerámica', 'artesanal'],
    featured: true,
    status: 'active',
    createdAt: '2026-06-10T16:00:00Z',
    updatedAt: '2026-08-20T16:00:00Z',
  },

  // Tokyo Cyber Tech Products (store_tokyo_02)
  {
    id: 'prod_tokyo_01',
    storeId: 'store_tokyo_02',
    sku: 'TK-KB-65',
    name: 'Ronin-65 CNC Mechanical Keyboard',
    slug: 'ronin-65-cnc-keyboard',
    description: 'Anodized aluminum 6063 casing, hot-swappable PCB, FR4 plate, and pre-lubed Gateron Oil King linear switches.',
    price: 189.00,
    compareAtPrice: 220.00,
    stock: 19,
    imageUrl: 'https://picsum.photos/seed/mech-keyboard/800/800',
    category: 'Keyboards',
    tags: ['keyboard', 'cnc', 'custom', 'gaming'],
    featured: true,
    status: 'active',
    createdAt: '2026-07-01T08:00:00Z',
    updatedAt: '2026-08-25T08:00:00Z',
  },
  {
    id: 'prod_tokyo_02',
    storeId: 'store_tokyo_02',
    sku: 'TK-AUD-02',
    name: 'Zero-Noise Planar Magnetic Headphones',
    slug: 'zero-noise-planar-headphones',
    description: 'Open-back planar magnetic audiophile headphones with carbon-fiber headband and memory foam lambskin pads.',
    price: 349.00,
    stock: 7,
    imageUrl: 'https://picsum.photos/seed/planar-headphones/800/800',
    category: 'Audio',
    tags: ['audio', 'audiophile', 'planar', 'wireless'],
    featured: true,
    status: 'active',
    createdAt: '2026-07-05T09:00:00Z',
    updatedAt: '2026-08-25T09:00:00Z',
  },
  {
    id: 'prod_tokyo_03',
    storeId: 'store_tokyo_02',
    sku: 'TK-DESK-03',
    name: 'Cyberpunk Neon Cyber Mat 900x400',
    slug: 'cyberpunk-neon-deskmat',
    description: 'Cordura water-resistant high-speed gaming surface with stitched anti-fray edging.',
    price: 35.00,
    stock: 65,
    imageUrl: 'https://picsum.photos/seed/desk-mat/800/800',
    category: 'Accessories',
    tags: ['deskmat', 'rgb', 'gaming'],
    featured: false,
    status: 'active',
    createdAt: '2026-07-10T12:00:00Z',
    updatedAt: '2026-08-25T12:00:00Z',
  },

  // Atelier Milano Products (store_milano_03)
  {
    id: 'prod_milano_01',
    storeId: 'store_milano_03',
    sku: 'ML-BAG-001',
    name: 'Borsa da Viaggio 48h in Pelle Pieno Fiore',
    slug: 'borsa-viaggio-48h-pelle',
    description: 'Weekend bag in vera pelle conciata al vegetale a Firenze con cerniere YKK Excella in ottone dorato.',
    price: 490.00,
    compareAtPrice: 580.00,
    stock: 5,
    imageUrl: 'https://picsum.photos/seed/leather-weekender/800/800',
    category: 'Pelletteria',
    tags: ['pelle', 'firenze', 'lusso', 'viaggio'],
    featured: true,
    status: 'active',
    createdAt: '2026-05-10T10:00:00Z',
    updatedAt: '2026-08-28T10:00:00Z',
  },
  {
    id: 'prod_milano_02',
    storeId: 'store_milano_03',
    sku: 'ML-WLT-002',
    name: 'Portafoglio Bifold Sartoriale con Clip Banconote',
    slug: 'portafoglio-bifold-sartoriale',
    description: 'Costruzione ultra-sottile in pelle di vitello liscia rifinita con cuciture a contrasto fatte a mano.',
    price: 110.00,
    stock: 22,
    imageUrl: 'https://picsum.photos/seed/leather-wallet/800/800',
    category: 'Accessori',
    tags: ['portafoglio', 'vitello', 'fattoamano'],
    featured: true,
    status: 'active',
    createdAt: '2026-05-15T11:00:00Z',
    updatedAt: '2026-08-28T11:00:00Z',
  },
  {
    id: 'prod_milano_03',
    storeId: 'store_milano_03',
    sku: 'ML-BELT-003',
    name: 'Cintura Intrecciata Artigianale Cognac',
    slug: 'cintura-intrecciata-cognac',
    description: 'Cintura in cuoio toscano intrecciato con fibbia in ottone satinato.',
    price: 95.00,
    stock: 14,
    imageUrl: 'https://picsum.photos/seed/leather-belt/800/800',
    category: 'Accessori',
    tags: ['cintura', 'cuoio', 'cognac'],
    featured: false,
    status: 'active',
    createdAt: '2026-05-20T14:00:00Z',
    updatedAt: '2026-08-28T14:00:00Z',
  },
];

const INITIAL_ORDERS: Order[] = [
  // Nordic Living Store Orders (store_nordic_01)
  {
    id: 'ord_nordic_101',
    storeId: 'store_nordic_01',
    orderNumber: 'ND-2026-101',
    customerName: 'Carlos Mendoza',
    customerEmail: 'carlos.mendoza@email.es',
    customerPhone: '+34 612 345 678',
    shippingAddress: 'Paseo de la Castellana 142, 4ºB, 28046 Madrid, España',
    totalAmount: 338.00,
    subtotal: 338.00,
    taxAmount: 58.66,
    shippingAmount: 0.00,
    currency: 'EUR',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'stripe_card',
    notes: 'Por favor dejar en conserjería si no estoy.',
    createdAt: '2026-08-28T14:22:00Z',
    updatedAt: '2026-08-29T10:15:00Z',
    items: [
      {
        id: 'item_101_1',
        orderId: 'ord_nordic_101',
        productId: 'prod_nordic_01',
        productName: 'Lámpara Colgante Vinterglow',
        price: 89.00,
        quantity: 1,
        subtotal: 89.00,
        imageUrl: 'https://picsum.photos/seed/vinterglow-lamp/800/800',
      },
      {
        id: 'item_101_2',
        orderId: 'ord_nordic_101',
        productId: 'prod_nordic_02',
        productName: 'Sillón Lounge Oslo en Roble y Lino',
        price: 249.00,
        quantity: 1,
        subtotal: 249.00,
        imageUrl: 'https://picsum.photos/seed/oslo-chair/800/800',
      },
    ],
  },
  {
    id: 'ord_nordic_102',
    storeId: 'store_nordic_01',
    orderNumber: 'ND-2026-102',
    customerName: 'Elena Rostova',
    customerEmail: 'elena.rostova@gmail.com',
    customerPhone: '+34 699 887 766',
    shippingAddress: 'Avinguda Diagonal 405, 2º 1ª, 08008 Barcelona, España',
    totalAmount: 93.99,
    subtotal: 89.00,
    taxAmount: 16.31,
    shippingAmount: 4.99,
    currency: 'EUR',
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'paypal',
    createdAt: '2026-08-29T18:40:00Z',
    updatedAt: '2026-08-29T18:42:00Z',
    items: [
      {
        id: 'item_102_1',
        orderId: 'ord_nordic_102',
        productId: 'prod_nordic_01',
        productName: 'Lámpara Colgante Vinterglow',
        price: 89.00,
        quantity: 1,
        subtotal: 89.00,
        imageUrl: 'https://picsum.photos/seed/vinterglow-lamp/800/800',
      },
    ],
  },
  {
    id: 'ord_nordic_103',
    storeId: 'store_nordic_01',
    orderNumber: 'ND-2026-103',
    customerName: 'Alejandro Morales',
    customerEmail: 'alejandro.m@empresa.com',
    customerPhone: '+34 655 443 322',
    shippingAddress: 'Calle Colón 22, Valencia, España',
    totalAmount: 45.00,
    subtotal: 45.00,
    taxAmount: 7.81,
    shippingAmount: 0.00,
    currency: 'EUR',
    status: 'pending',
    paymentStatus: 'paid',
    paymentMethod: 'stripe_card',
    createdAt: '2026-08-30T00:15:00Z',
    updatedAt: '2026-08-30T00:15:00Z',
    items: [
      {
        id: 'item_103_1',
        orderId: 'ord_nordic_103',
        productId: 'prod_nordic_04',
        productName: 'Jarrón de Cerámica Arenisca',
        price: 45.00,
        quantity: 1,
        subtotal: 45.00,
        imageUrl: 'https://picsum.photos/seed/nordic-vase/800/800',
      },
    ],
  },

  // Tokyo Tech Orders (store_tokyo_02)
  {
    id: 'ord_tokyo_201',
    storeId: 'store_tokyo_02',
    orderNumber: 'TK-2026-501',
    customerName: 'Liam Miller',
    customerEmail: 'liam.miller@techdev.us',
    customerPhone: '+1 415 555 0199',
    shippingAddress: '742 Evergreen Terrace, San Francisco, CA 94107, USA',
    totalAmount: 224.00,
    subtotal: 224.00,
    taxAmount: 20.36,
    shippingAmount: 0.00,
    currency: 'USD',
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'stripe_apple_pay',
    createdAt: '2026-08-27T16:00:00Z',
    updatedAt: '2026-08-28T09:00:00Z',
    items: [
      {
        id: 'item_201_1',
        orderId: 'ord_tokyo_201',
        productId: 'prod_tokyo_01',
        productName: 'Ronin-65 CNC Mechanical Keyboard',
        price: 189.00,
        quantity: 1,
        subtotal: 189.00,
        imageUrl: 'https://picsum.photos/seed/mech-keyboard/800/800',
      },
      {
        id: 'item_201_2',
        orderId: 'ord_tokyo_201',
        productId: 'prod_tokyo_03',
        productName: 'Cyberpunk Neon Cyber Mat 900x400',
        price: 35.00,
        quantity: 1,
        subtotal: 35.00,
        imageUrl: 'https://picsum.photos/seed/desk-mat/800/800',
      },
    ],
  },

  // Atelier Milano Orders (store_milano_03)
  {
    id: 'ord_milano_301',
    storeId: 'store_milano_03',
    orderNumber: 'ML-2026-801',
    customerName: 'Matteo Ferrari',
    customerEmail: 'matteo.ferrari@studio.it',
    customerPhone: '+39 347 112 2334',
    shippingAddress: 'Via Monte Napoleone 8, 20121 Milano, Italia',
    totalAmount: 600.00,
    subtotal: 600.00,
    taxAmount: 108.20,
    shippingAmount: 0.00,
    currency: 'EUR',
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'stripe_card',
    createdAt: '2026-08-29T11:30:00Z',
    updatedAt: '2026-08-29T12:00:00Z',
    items: [
      {
        id: 'item_301_1',
        orderId: 'ord_milano_301',
        productId: 'prod_milano_01',
        productName: 'Borsa da Viaggio 48h in Pelle Pieno Fiore',
        price: 490.00,
        quantity: 1,
        subtotal: 490.00,
        imageUrl: 'https://picsum.photos/seed/leather-weekender/800/800',
      },
      {
        id: 'item_301_2',
        orderId: 'ord_milano_301',
        productId: 'prod_milano_02',
        productName: 'Portafoglio Bifold Sartoriale con Clip Banconote',
        price: 110.00,
        quantity: 1,
        subtotal: 110.00,
        imageUrl: 'https://picsum.photos/seed/leather-wallet/800/800',
      },
    ],
  },
];

const INITIAL_PLUGINS: StorePlugin[] = [
  // Nordic Living Plugins
  {
    id: 'plug_nd_1',
    storeId: 'store_nordic_01',
    pluginKey: 'ai_seo',
    name: 'AI SEO & Smart Meta Auto-Pilot',
    description: 'Genera metadatos optimizados, schema JSON-LD y palabras clave con Gemini AI.',
    icon: 'Sparkles',
    category: 'AI & SEO',
    enabled: true,
    config: { autoGenerateMeta: true, model: 'gemini-3.7-flash', targetCountry: 'ES' },
    version: '2.4.0',
  },
  {
    id: 'plug_nd_2',
    storeId: 'store_nordic_01',
    pluginKey: 'whatsapp_chat',
    name: 'WhatsApp Floating Checkout & Support',
    description: 'Botón flotante en tienda con mensaje de carrito y soporte directo por WhatsApp.',
    icon: 'MessageCircle',
    category: 'Sales',
    enabled: true,
    config: { phone: '+34600112233', greetingMessage: '¡Hola! ¿En qué podemos ayudarte?', position: 'bottom-right' },
    version: '1.8.2',
  },
  {
    id: 'plug_nd_3',
    storeId: 'store_nordic_01',
    pluginKey: 'multilingual',
    name: 'Multi-Language AI Auto-Translator',
    description: 'Permite traducir catálogo y tienda al instante a Español, Inglés, Italiano, Francés y Alemán.',
    icon: 'Globe',
    category: 'Localization',
    enabled: true,
    config: { defaultLang: 'es', activeLangs: ['es', 'en', 'it', 'fr', 'de'], autoTranslateOnSave: true },
    version: '3.1.0',
  },
  {
    id: 'plug_nd_4',
    storeId: 'store_nordic_01',
    pluginKey: 'stripe_gateway',
    name: 'Stripe & Apple Pay Gateway Pro',
    description: 'Procesamiento de pagos seguro con tarjeta de crédito, Apple Pay y Google Pay.',
    icon: 'CreditCard',
    category: 'Payments',
    enabled: true,
    config: { sandboxMode: true, currency: 'EUR' },
    version: '4.0.1',
  },
  {
    id: 'plug_nd_5',
    storeId: 'store_nordic_01',
    pluginKey: 'reviews',
    name: 'Customer Verified Reviews & Badges',
    description: 'Muestra opiniones con estrellas, fotos de clientes y sellos de compra verificada.',
    icon: 'Star',
    category: 'Marketing',
    enabled: true,
    config: { showOnProductPage: true, autoApprove5Stars: true },
    version: '1.5.0',
  },
  {
    id: 'plug_nd_6',
    storeId: 'store_nordic_01',
    pluginKey: 'coupons',
    name: 'Dynamic Coupons & Flash Discounts',
    description: 'Gestor de cupones de descuento porcentuales, fijos y envío gratis con banner.',
    icon: 'Tag',
    category: 'Sales',
    enabled: true,
    config: { activeCode: 'FENIX10', discountPercent: 10 },
    version: '2.0.0',
  },

  // Tokyo Tech Plugins
  {
    id: 'plug_tk_1',
    storeId: 'store_tokyo_02',
    pluginKey: 'ai_seo',
    name: 'AI SEO & Smart Meta Auto-Pilot',
    description: 'Genera metadatos optimizados y schema JSON-LD con Gemini AI.',
    icon: 'Sparkles',
    category: 'AI & SEO',
    enabled: true,
    config: { autoGenerateMeta: true, model: 'gemini-3.7-flash', targetCountry: 'US' },
    version: '2.4.0',
  },
  {
    id: 'plug_tk_2',
    storeId: 'store_tokyo_02',
    pluginKey: 'stripe_gateway',
    name: 'Stripe & Apple Pay Gateway Pro',
    description: 'Procesamiento de pagos global con tarjetas y billeteras digitales.',
    icon: 'CreditCard',
    category: 'Payments',
    enabled: true,
    config: { sandboxMode: true, currency: 'USD' },
    version: '4.0.1',
  },
  {
    id: 'plug_tk_3',
    storeId: 'store_tokyo_02',
    pluginKey: 'pixel_tracker',
    name: 'Meta Pixel & GA4 E-commerce Tracker',
    description: 'Eventos de AddToCart, ViewContent y Purchase sincronizados en tiempo real.',
    icon: 'Activity',
    category: 'Marketing',
    enabled: true,
    config: { pixelId: 'PIXEL-882910', trackEvents: ['AddToCart', 'Purchase', 'PageView'] },
    version: '2.1.0',
  },

  // Atelier Milano Plugins
  {
    id: 'plug_ml_1',
    storeId: 'store_milano_03',
    pluginKey: 'whatsapp_chat',
    name: 'WhatsApp Concierge & VIP Support',
    description: 'Atención personalizada para clientes de lujo con botón de chat directo.',
    icon: 'MessageCircle',
    category: 'Sales',
    enabled: true,
    config: { phone: '+39021234567', greetingMessage: 'Benvenuto in Atelier Milano. Come possiamo aiutarti?', position: 'bottom-right' },
    version: '1.8.2',
  },
  {
    id: 'plug_ml_2',
    storeId: 'store_milano_03',
    pluginKey: 'stripe_gateway',
    name: 'Stripe & Apple Pay Gateway Pro',
    description: 'Pagos seguros con tarjeta y Klarna 3 plazos.',
    icon: 'CreditCard',
    category: 'Payments',
    enabled: true,
    config: { sandboxMode: true, currency: 'EUR' },
    version: '4.0.1',
  },
  {
    id: 'plug_ml_3',
    storeId: 'store_milano_03',
    pluginKey: 'multilingual',
    name: 'Multi-Language AI Auto-Translator',
    description: 'Traducción multi-idioma (IT, EN, ES, FR) para tienda de lujo.',
    icon: 'Globe',
    category: 'Localization',
    enabled: true,
    config: { defaultLang: 'it', activeLangs: ['it', 'en', 'es', 'fr'], autoTranslateOnSave: true },
    version: '3.1.0',
  },
];

export const INITIAL_AUCTIONS: AuctionItem[] = [
  {
    id: 'auc_nordic_01',
    storeId: 'store_nordic_01',
    title: 'Silla Vintage Danesa Arne Jacobsen Original (1968)',
    description: 'Pieza de coleccionista en cuero coñac patinado y estructura de aluminio pulido. Certificado de autenticidad incluido.',
    startingPrice: 350.00,
    currentBid: 520.00,
    reservePrice: 600.00,
    minIncrement: 25.00,
    totalBids: 7,
    category: 'Muebles de Colección',
    imageUrl: 'https://images.unsplash.com/photo-1580481077197-22f3aa6e93ca?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    endsAt: new Date(Date.now() + 86400000 * 3).toISOString(),
    bidsHistory: [
      { id: 'b1', bidderName: 'Klaus M.', amount: 400.00, timestamp: '2026-08-28T14:20:00Z' },
      { id: 'b2', bidderName: 'Elena V.', amount: 450.00, timestamp: '2026-08-29T10:15:00Z' },
      { id: 'b3', bidderName: 'Marcus T.', amount: 520.00, timestamp: '2026-08-30T02:40:00Z' },
    ],
    createdAt: '2026-08-25T10:00:00Z',
  },
  {
    id: 'auc_nordic_02',
    storeId: 'store_nordic_01',
    title: 'Lámpara de Pie Art Deco de Bronce Macizo (Edición Limitada)',
    description: 'Diseño escandinavo de mediados de siglo con difusor de alabastro natural tallado a mano.',
    startingPrice: 180.00,
    currentBid: 290.00,
    reservePrice: 320.00,
    minIncrement: 15.00,
    totalBids: 5,
    category: 'Iluminación Exclusiva',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    endsAt: new Date(Date.now() + 86400000 * 5).toISOString(),
    bidsHistory: [
      { id: 'b4', bidderName: 'Sofia R.', amount: 220.00, timestamp: '2026-08-29T16:00:00Z' },
      { id: 'b5', bidderName: 'David H.', amount: 290.00, timestamp: '2026-08-30T01:10:00Z' },
    ],
    createdAt: '2026-08-26T12:00:00Z',
  },
];

export const INITIAL_PROPERTIES: PropertyItem[] = [
  {
    id: 'prop_nordic_01',
    storeId: 'store_nordic_01',
    title: 'Ático Minimalista con Terraza Panorámica en el Centro',
    description: 'Exclusivo ático de diseño nórdico con acabados en madera de roble, ventanales de suelo a techo, cocina de autor y terraza con vistas 360°.',
    type: 'penthouse',
    operation: 'sale',
    price: 485000,
    currency: 'EUR',
    areaM2: 145,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpots: 1,
    location: 'Copenhague / Centro Histórico',
    address: 'Østergade 42, 4º Planta',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    amenities: ['Terraza 35m²', 'Ascensor Directo', 'Calefacción Suelo Radiante', 'Domótica Inteligente', 'Trastero'],
    featured: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/tour-nordic-penthouse',
    createdAt: '2026-08-10T10:00:00Z',
  },
  {
    id: 'prop_nordic_02',
    storeId: 'store_nordic_01',
    title: 'Villa Escandinava Sostenible con Jardín Privado',
    description: 'Construcción bioclimática con certificación energética A+, paneles solares integrados, chimenea nórdica y amplio jardín arbolado.',
    type: 'villa',
    operation: 'sale',
    price: 720000,
    currency: 'EUR',
    areaM2: 260,
    bedrooms: 4,
    bathrooms: 3,
    parkingSpots: 2,
    location: 'Roskilde / Zona Residencial',
    address: 'Skovvej 18',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    amenities: ['Piscina Climatizada', 'Jardín 450m²', 'Paneles Solares', 'Sauna Nórdica', 'Cargador EV'],
    featured: true,
    status: 'available',
    createdAt: '2026-08-14T11:00:00Z',
  },
  {
    id: 'prop_nordic_03',
    storeId: 'store_nordic_01',
    title: 'Estudio de Diseño Loft en Alquiler Temporal o Largo Plazo',
    description: 'Completamente amueblado con piezas de autor, iluminación cálida, internet de alta velocidad y conserjería.',
    type: 'apartment',
    operation: 'rent',
    price: 1450,
    currency: 'EUR',
    areaM2: 65,
    bedrooms: 1,
    bathrooms: 1,
    parkingSpots: 0,
    location: 'Vesterbro / Barrio Creativo',
    address: 'Istedgade 88',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    amenities: ['Amueblado Premium', 'Fibra 1Gbps', 'Gastos Incluidos', 'Aire Acondicionado'],
    featured: false,
    status: 'available',
    createdAt: '2026-08-18T09:30:00Z',
  },
];

export const INITIAL_CLASSIFIED_ADS: ClassifiedAd[] = [
  {
    id: 'ad_nordic_01',
    storeId: 'store_nordic_01',
    title: 'Bicicleta Urbana Holandesa VanMoof S3 Impecable',
    description: 'En perfecto estado, motor eléctrico con 85km de autonomía, cambios automáticos y candado antirrobo integrado.',
    category: 'Motor & Vehículos',
    price: 1150,
    currency: 'EUR',
    condition: 'like_new',
    location: 'Copenhague',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    contactName: 'Lars Petersen',
    contactPhone: '+45 20 12 34 56',
    contactWhatsapp: '+4520123456',
    status: 'active',
    views: 142,
    featured: true,
    createdAt: '2026-08-20T15:00:00Z',
  },
  {
    id: 'ad_nordic_02',
    storeId: 'store_nordic_01',
    title: 'Cámara Fotográfica Leica Q2 Full-Frame con Lente 28mm f/1.7',
    description: 'Incluye caja original, correa de cuero artesanal, 2 baterías y parasol metálico. Menos de 4.000 disparos.',
    category: 'Tecnología & Móviles',
    price: 3400,
    currency: 'EUR',
    condition: 'like_new',
    location: 'Aarhus',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    contactName: 'Maja Nielsen',
    contactPhone: '+45 31 88 99 00',
    contactWhatsapp: '+4531889900',
    status: 'active',
    views: 290,
    featured: true,
    createdAt: '2026-08-22T11:20:00Z',
  },
  {
    id: 'ad_nordic_03',
    storeId: 'store_nordic_01',
    title: 'Mesa de Comedor Extensible en Roble Macizo Danés',
    description: 'Mesa artesanal de 200cm extensible a 300cm. Acabado aceite natural mate, capacidad para 10 comensales.',
    category: 'Hogar & Muebles',
    price: 680,
    currency: 'EUR',
    condition: 'used',
    location: 'Odense',
    imageUrl: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80',
    contactName: 'Frederik Berg',
    contactPhone: '+45 40 55 66 77',
    contactWhatsapp: '+4540556677',
    status: 'active',
    views: 98,
    featured: false,
    createdAt: '2026-08-24T18:00:00Z',
  },
];

export const INITIAL_TRANSLATIONS: StoreTranslation[] = [
  {
    id: 'tr_nd_1',
    storeId: 'store_nordic_01',
    entityType: 'product',
    entityId: 'prod_nordic_01',
    lang: 'en',
    field: 'name',
    translatedText: 'Vinterglow Pendant Lamp',
  },
  {
    id: 'tr_nd_2',
    storeId: 'store_nordic_01',
    entityType: 'product',
    entityId: 'prod_nordic_01',
    lang: 'en',
    field: 'description',
    translatedText: 'Polished brass pendant lamp with mouth-blown opal glass shade. Warm ambient diffusion (2700K).',
  },
  {
    id: 'tr_nd_3',
    storeId: 'store_nordic_01',
    entityType: 'product',
    entityId: 'prod_nordic_02',
    lang: 'en',
    field: 'name',
    translatedText: 'Oslo Lounge Chair in Oak & Linen',
  },
  {
    id: 'tr_nd_4',
    storeId: 'store_nordic_01',
    entityType: 'ui',
    entityId: 'cart_checkout',
    lang: 'en',
    field: 'checkout_button',
    translatedText: 'Proceed to Secure Checkout',
  },
];

// In-Memory Multi-tenant Storage with LocalStorage bridge
class MultiTenantDB {
  private stores: Store[] = [...INITIAL_STORES];
  private products: Product[] = [...INITIAL_PRODUCTS];
  private orders: Order[] = [...INITIAL_ORDERS];
  private plugins: StorePlugin[] = [...INITIAL_PLUGINS];
  private translations: StoreTranslation[] = [...INITIAL_TRANSLATIONS];
  private licensePlans: LicensePlan[] = [...INITIAL_LICENSE_PLANS];
  private licenses: License[] = [...INITIAL_LICENSES];
  private blogPosts: BlogPost[] = [...INITIAL_BLOG_POSTS];
  private auctions: AuctionItem[] = [...INITIAL_AUCTIONS];
  private properties: PropertyItem[] = [...INITIAL_PROPERTIES];
  private classifiedAds: ClassifiedAd[] = [...INITIAL_CLASSIFIED_ADS];
  private initialized = false;

  constructor() {
    this.loadFromLocalStorage();
  }

  private loadFromLocalStorage() {
    if (typeof window !== 'undefined') {
      try {
        const s = localStorage.getItem('fenix_stores');
        if (s) this.stores = JSON.parse(s);

        const p = localStorage.getItem('fenix_products');
        if (p) this.products = JSON.parse(p);

        const o = localStorage.getItem('fenix_orders');
        if (o) this.orders = JSON.parse(o);

        const pl = localStorage.getItem('fenix_plugins');
        if (pl) this.plugins = JSON.parse(pl);

        const tr = localStorage.getItem('fenix_translations');
        if (tr) this.translations = JSON.parse(tr);

        const lp = localStorage.getItem('fenix_license_plans');
        if (lp) this.licensePlans = JSON.parse(lp);

        const lic = localStorage.getItem('fenix_licenses');
        if (lic) this.licenses = JSON.parse(lic);

        const bp = localStorage.getItem('fenix_blog_posts');
        if (bp) this.blogPosts = JSON.parse(bp);

        const auc = localStorage.getItem('fenix_auctions');
        if (auc) this.auctions = JSON.parse(auc);

        const prop = localStorage.getItem('fenix_properties');
        if (prop) this.properties = JSON.parse(prop);

        const ads = localStorage.getItem('fenix_classified_ads');
        if (ads) this.classifiedAds = JSON.parse(ads);

        this.initialized = true;
      } catch (e) {
        console.warn('LocalStorage not accessible, running in-memory DB', e);
      }
    }
  }

  private saveToLocalStorage() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('fenix_stores', JSON.stringify(this.stores));
        localStorage.setItem('fenix_products', JSON.stringify(this.products));
        localStorage.setItem('fenix_orders', JSON.stringify(this.orders));
        localStorage.setItem('fenix_plugins', JSON.stringify(this.plugins));
        localStorage.setItem('fenix_translations', JSON.stringify(this.translations));
        localStorage.setItem('fenix_license_plans', JSON.stringify(this.licensePlans));
        localStorage.setItem('fenix_licenses', JSON.stringify(this.licenses));
        localStorage.setItem('fenix_blog_posts', JSON.stringify(this.blogPosts));
        localStorage.setItem('fenix_auctions', JSON.stringify(this.auctions));
        localStorage.setItem('fenix_properties', JSON.stringify(this.properties));
        localStorage.setItem('fenix_classified_ads', JSON.stringify(this.classifiedAds));
      } catch (e) {
        // ignore
      }
    }
  }

  // ----------------------------------------------------
  // STORE (TENANT) METHODS
  // ----------------------------------------------------
  public getAllStores(): Store[] {
    return this.stores;
  }

  public getStoreById(storeId: string): Store | null {
    return this.stores.find((s) => s.id === storeId) || null;
  }

  public getStoreBySlug(slug: string): Store | null {
    return this.stores.find((s) => s.slug.toLowerCase() === slug.toLowerCase()) || null;
  }

  public getStoreByDomain(domain: string): Store | null {
    return (
      this.stores.find(
        (s) => s.customDomain && s.customDomain.toLowerCase() === domain.toLowerCase()
      ) || null
    );
  }

  public createStore(data: Partial<Store> & { name: string; slug: string; ownerEmail: string }): Store {
    const existing = this.getStoreBySlug(data.slug);
    if (existing) {
      throw new Error(`El slug "${data.slug}" ya está en uso por otra tienda.`);
    }

    const newStore: Store = {
      id: `store_${data.slug.replace(/[^a-z0-9]/gi, '_')}_${Date.now().toString().slice(-4)}`,
      name: data.name,
      slug: data.slug.toLowerCase(),
      customDomain: data.customDomain || undefined,
      ownerEmail: data.ownerEmail,
      plan: data.plan || 'growth',
      currency: data.currency || 'EUR',
      currencySymbol: data.currency === 'USD' ? '$' : data.currency === 'GBP' ? '£' : '€',
      defaultLanguage: data.defaultLanguage || 'es',
      supportedLangs: data.supportedLangs || ['es', 'en', 'it'],
      logoUrl: data.logoUrl || `https://picsum.photos/seed/${data.slug}/200/200`,
      description: data.description || `Tienda online creada con FenixCMS SaaS`,
      bannerText: data.bannerText || '🎉 ¡Bienvenidos a nuestra nueva tienda oficial!',
      primaryColor: data.primaryColor || '#2563eb',
      activeThemeId: data.activeThemeId || 'modern-minimal',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      taxRatePercent: data.taxRatePercent ?? 21.0,
      shippingCost: data.shippingCost ?? 4.99,
      freeShippingMin: data.freeShippingMin ?? 50.0,
      whatsappNumber: data.whatsappNumber,
      seoTitle: data.seoTitle || `${data.name} | Tienda Online Oficial`,
      seoDescription: data.seoDescription || data.description,
      analyticsId: data.analyticsId,
    };

    this.stores.push(newStore);

    // Auto-create initial sample products for the new tenant
    const starterProd1: Product = {
      id: `prod_${newStore.id}_1`,
      storeId: newStore.id,
      sku: 'PRD-001',
      name: `${data.name} Producto Estrella`,
      slug: 'producto-estrella',
      description: 'Producto destacado de alta calidad con garantía y envío express.',
      price: 49.99,
      compareAtPrice: 65.00,
      stock: 25,
      imageUrl: 'https://picsum.photos/seed/starter-prod-1/800/800',
      category: 'Destacados',
      tags: ['nuevo', 'destacado', 'popular'],
      featured: true,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const starterProd2: Product = {
      id: `prod_${newStore.id}_2`,
      storeId: newStore.id,
      sku: 'PRD-002',
      name: `${data.name} Accesorio Premium`,
      slug: 'accesorio-premium',
      description: 'Complemento elegante diseñado para mejorar tu experiencia de compra.',
      price: 29.99,
      stock: 40,
      imageUrl: 'https://picsum.photos/seed/starter-prod-2/800/800',
      category: 'Accesorios',
      tags: ['accesorio', 'calidad'],
      featured: false,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.products.push(starterProd1, starterProd2);

    // Auto-seed default plugins
    const defaultPlugins: StorePlugin[] = [
      {
        id: `plug_${newStore.id}_seo`,
        storeId: newStore.id,
        pluginKey: 'ai_seo',
        name: 'AI SEO & Smart Meta Auto-Pilot',
        description: 'Genera metadatos y SEO con Gemini AI.',
        icon: 'Sparkles',
        category: 'AI & SEO',
        enabled: true,
        config: { autoGenerateMeta: true, model: 'gemini-3.7-flash' },
        version: '2.4.0',
      },
      {
        id: `plug_${newStore.id}_wa`,
        storeId: newStore.id,
        pluginKey: 'whatsapp_chat',
        name: 'WhatsApp Floating Checkout',
        description: 'Botón de WhatsApp flotante.',
        icon: 'MessageCircle',
        category: 'Sales',
        enabled: false,
        config: { phone: '', greetingMessage: '¡Hola! ¿En qué puedo ayudarte?' },
        version: '1.8.2',
      },
      {
        id: `plug_${newStore.id}_ml`,
        storeId: newStore.id,
        pluginKey: 'multilingual',
        name: 'Multi-Language AI Auto-Translator',
        description: 'Traducción multi-idioma.',
        icon: 'Globe',
        category: 'Localization',
        enabled: true,
        config: { defaultLang: newStore.defaultLanguage, activeLangs: newStore.supportedLangs },
        version: '3.1.0',
      },
    ];

    this.plugins.push(...defaultPlugins);

    this.saveToLocalStorage();
    return newStore;
  }

  public updateStore(storeId: string, data: Partial<Store>): Store {
    const idx = this.stores.findIndex((s) => s.id === storeId);
    if (idx === -1) {
      throw new Error(`Store with id "${storeId}" not found.`);
    }

    this.stores[idx] = {
      ...this.stores[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    this.saveToLocalStorage();
    return this.stores[idx];
  }

  // ----------------------------------------------------
  // PRODUCTS (STRICT TENANT ISOLATION: storeId MANDATORY)
  // ----------------------------------------------------
  public getProductsByStore(storeId: string): Product[] {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query products.');
    }
    return this.products.filter((p) => p.storeId === storeId);
  }

  public getProductById(storeId: string, productId: string): Product | null {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query products.');
    }
    return this.products.find((p) => p.storeId === storeId && p.id === productId) || null;
  }

  public createProduct(storeId: string, data: Omit<Product, 'id' | 'storeId' | 'createdAt' | 'updatedAt'>): Product {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create product.');
    }

    const newProd: Product = {
      ...data,
      id: `prod_${storeId}_${Date.now()}`,
      storeId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.products.unshift(newProd);
    this.saveToLocalStorage();
    return newProd;
  }

  public updateProduct(storeId: string, productId: string, data: Partial<Product>): Product {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to update product.');
    }

    const idx = this.products.findIndex((p) => p.storeId === storeId && p.id === productId);
    if (idx === -1) {
      throw new Error(`Product "${productId}" not found for store "${storeId}".`);
    }

    this.products[idx] = {
      ...this.products[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    this.saveToLocalStorage();
    return this.products[idx];
  }

  public deleteProduct(storeId: string, productId: string): boolean {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to delete product.');
    }

    const initialLen = this.products.length;
    this.products = this.products.filter((p) => !(p.storeId === storeId && p.id === productId));
    this.saveToLocalStorage();
    return this.products.length < initialLen;
  }

  // ----------------------------------------------------
  // ORDERS (STRICT TENANT ISOLATION: storeId MANDATORY)
  // ----------------------------------------------------
  public getOrdersByStore(storeId: string): Order[] {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query orders.');
    }
    return this.orders
      .filter((o) => o.storeId === storeId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public createOrder(storeId: string, orderData: Omit<Order, 'id' | 'storeId' | 'createdAt' | 'updatedAt' | 'orderNumber'>): Order {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create order.');
    }

    const store = this.getStoreById(storeId);
    const prefix = store?.slug.substring(0, 2).toUpperCase() || 'FX';
    const randomNum = Math.floor(1000 + Math.random() * 9000);

    const newOrder: Order = {
      ...orderData,
      id: `ord_${storeId}_${Date.now()}`,
      storeId,
      orderNumber: `${prefix}-2026-${randomNum}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Deduct stock from products
    newOrder.items.forEach((item) => {
      if (item.productId) {
        const prod = this.products.find((p) => p.storeId === storeId && p.id === item.productId);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - item.quantity);
        }
      }
    });

    this.orders.unshift(newOrder);
    this.saveToLocalStorage();
    return newOrder;
  }

  public updateOrderStatus(storeId: string, orderId: string, status: Order['status']): Order {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to update order status.');
    }

    const idx = this.orders.findIndex((o) => o.storeId === storeId && o.id === orderId);
    if (idx === -1) {
      throw new Error(`Order "${orderId}" not found for store "${storeId}".`);
    }

    this.orders[idx] = {
      ...this.orders[idx],
      status,
      updatedAt: new Date().toISOString(),
    };

    this.saveToLocalStorage();
    return this.orders[idx];
  }

  // ----------------------------------------------------
  // PLUGINS (STRICT TENANT ISOLATION)
  // ----------------------------------------------------
  public getPluginsByStore(storeId: string): StorePlugin[] {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query plugins.');
    }
    return this.plugins.filter((p) => p.storeId === storeId);
  }

  public togglePlugin(storeId: string, pluginKey: StorePlugin['pluginKey'], enabled: boolean, config?: Record<string, any>): StorePlugin {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to toggle plugin.');
    }

    let plugin = this.plugins.find((p) => p.storeId === storeId && p.pluginKey === pluginKey);

    if (plugin) {
      plugin.enabled = enabled;
      if (config) {
        plugin.config = { ...plugin.config, ...config };
      }
    } else {
      // Find template
      plugin = {
        id: `plug_${storeId}_${pluginKey}`,
        storeId,
        pluginKey,
        name: pluginKey.replace('_', ' ').toUpperCase(),
        description: 'Plugin extension for store functionality.',
        icon: 'Package',
        category: 'Sales',
        enabled,
        config: config || {},
        version: '1.0.0',
      };
      this.plugins.push(plugin);
    }

    this.saveToLocalStorage();
    return plugin;
  }

  // ----------------------------------------------------
  // TRANSLATIONS (STRICT TENANT ISOLATION)
  // ----------------------------------------------------
  public getTranslationsByStore(storeId: string, lang?: string): StoreTranslation[] {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query translations.');
    }
    if (lang) {
      return this.translations.filter((t) => t.storeId === storeId && t.lang === lang);
    }
    return this.translations.filter((t) => t.storeId === storeId);
  }

  public saveTranslation(storeId: string, translation: Omit<StoreTranslation, 'id' | 'storeId'>): StoreTranslation {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to save translation.');
    }

    const idx = this.translations.findIndex(
      (t) =>
        t.storeId === storeId &&
        t.entityType === translation.entityType &&
        t.entityId === translation.entityId &&
        t.lang === translation.lang &&
        t.field === translation.field
    );

    if (idx !== -1) {
      this.translations[idx].translatedText = translation.translatedText;
      this.saveToLocalStorage();
      return this.translations[idx];
    } else {
      const newTr: StoreTranslation = {
        ...translation,
        id: `tr_${storeId}_${Date.now()}`,
        storeId,
      };
      this.translations.push(newTr);
      this.saveToLocalStorage();
      return newTr;
    }
  }

  public getThemes(): StoreTheme[] {
    return SYSTEM_THEMES;
  }

  // ----------------------------------------------------
  // SUPER ADMIN: LICENSE PLANS & PRICING & DISCOUNTS
  // ----------------------------------------------------
  public getLicensePlans(): LicensePlan[] {
    return this.licensePlans;
  }

  public getLicensePlanById(id: string): LicensePlan | null {
    return this.licensePlans.find((p) => p.id === id) || null;
  }

  public updateLicensePlan(id: string, updates: Partial<LicensePlan>): LicensePlan {
    const plan = this.getLicensePlanById(id);
    if (!plan) {
      throw new Error(`Plan con ID "${id}" no encontrado.`);
    }

    Object.assign(plan, updates);
    this.saveToLocalStorage();
    return plan;
  }

  public createLicensePlan(planData: Omit<LicensePlan, 'id'>): LicensePlan {
    const newPlan: LicensePlan = {
      ...planData,
      id: `plan_${Date.now()}`,
    };
    this.licensePlans.push(newPlan);
    this.saveToLocalStorage();
    return newPlan;
  }

  // ----------------------------------------------------
  // SUPER ADMIN: LICENSES MANAGEMENT
  // ----------------------------------------------------
  public getLicenses(): License[] {
    return this.licenses;
  }

  public getLicenseById(id: string): License | null {
    return this.licenses.find((l) => l.id === id) || null;
  }

  public getLicenseByStoreId(storeId: string): License | null {
    return this.licenses.find((l) => l.storeId === storeId) || null;
  }

  public getLicenseByKey(licenseKey: string): License | null {
    return this.licenses.find((l) => l.licenseKey.toLowerCase() === licenseKey.toLowerCase().trim()) || null;
  }

  public updateLicenseStatus(licenseId: string, status: 'active' | 'expired' | 'suspended' | 'trial'): License {
    const lic = this.getLicenseById(licenseId);
    if (!lic) {
      throw new Error(`Licencia con ID "${licenseId}" no encontrada.`);
    }
    lic.status = status;

    // Sync status to store
    const store = this.getStoreById(lic.storeId);
    if (store) {
      store.licenseStatus = status;
    }

    this.saveToLocalStorage();
    return lic;
  }

  public extendLicense(licenseId: string, months: number = 12): License {
    const lic = this.getLicenseById(licenseId);
    if (!lic) {
      throw new Error(`Licencia con ID "${licenseId}" no encontrada.`);
    }

    const currentExpire = new Date(lic.expiresAt).getTime() > Date.now() ? new Date(lic.expiresAt) : new Date();
    currentExpire.setMonth(currentExpire.getMonth() + months);
    lic.expiresAt = currentExpire.toISOString();
    lic.status = 'active';

    const store = this.getStoreById(lic.storeId);
    if (store) {
      store.licenseStatus = 'active';
      store.licenseExpiresAt = lic.expiresAt;
    }

    this.saveToLocalStorage();
    return lic;
  }

  public updateLicense(licenseId: string, updates: Partial<License>): License {
    const lic = this.getLicenseById(licenseId);
    if (!lic) {
      throw new Error(`Licencia con ID "${licenseId}" no encontrada.`);
    }

    Object.assign(lic, updates);

    // If registered domain or customerDomain updated, sync to store
    if (updates.registeredDomain || updates.customerDomain) {
      const store = this.getStoreById(lic.storeId);
      if (store) {
        store.customDomain = updates.registeredDomain || updates.customerDomain;
      }
    }

    this.saveToLocalStorage();
    return lic;
  }

  // ----------------------------------------------------
  // SAAS FRONTEND: PURCHASE LICENSE & PROVISION STORE + BLOG
  // ----------------------------------------------------
  public purchaseLicense(data: {
    planId: string;
    billingCycle: 'monthly' | 'yearly';
    promoCode?: string;
    customerName: string;
    companyName?: string;
    customerEmail: string;
    customerPhone?: string;
    address?: string;
    streetNumber?: string;
    postalCode?: string;
    province?: string;
    country?: string;
    domainOption1?: string;
    domainOption2?: string;
    domainOption3?: string;
    registeredDomain?: string;
    storeName: string;
    slug: string;
    customDomain?: string;
    currency?: string;
    primaryColor?: string;
    activeThemeId?: string;
  }): { store: Store; license: License } {
    const plan = this.getLicensePlanById(data.planId);
    if (!plan) {
      throw new Error('El plan de licencia seleccionado no existe.');
    }

    // Check slug uniqueness
    const existing = this.getStoreBySlug(data.slug);
    if (existing) {
      throw new Error(`El identificador de tienda /${data.slug} ya está reservado. Prueba con otro.`);
    }

    // Price and Discount Calculation
    const basePrice = data.billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
    let totalDiscountPercent = plan.discountPercent || 0;

    // Check if extra promo code applied
    if (data.promoCode && data.promoCode.trim().toUpperCase() === plan.promoCode?.toUpperCase()) {
      totalDiscountPercent = Math.min(60, totalDiscountPercent + 10);
    } else if (data.promoCode && data.promoCode.trim().toUpperCase() === 'FENIXLAUNCH') {
      totalDiscountPercent = Math.min(70, totalDiscountPercent + 15);
    }

    const discountAmount = (basePrice * totalDiscountPercent) / 100;
    const finalAmountPaid = Math.max(0, basePrice - discountAmount);

    // Primary domain choice from the 3 options
    const chosenDomain = data.registeredDomain || data.domainOption1 || data.customDomain || `${data.slug}.fenixcms.store`;

    // Generate unique license key (e.g. FX-8492-GROWTH-7A)
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const licenseKey = `FX-${randomCode}-${plan.slug.toUpperCase()}-${randomHex}`;

    // Expiration date
    const expires = new Date();
    if (data.billingCycle === 'yearly') {
      expires.setFullYear(expires.getFullYear() + 1);
    } else {
      expires.setMonth(expires.getMonth() + 1);
    }

    // 1. Create Tenant Store
    const newStore = this.createStore({
      name: data.storeName,
      slug: data.slug,
      customDomain: chosenDomain || undefined,
      ownerEmail: data.customerEmail,
      plan: plan.slug,
      currency: data.currency || 'EUR',
      primaryColor: data.primaryColor || '#2563eb',
      activeThemeId: data.activeThemeId || 'modern-minimal',
      blogEnabled: true,
    });

    // Update store with license details
    newStore.licenseKey = licenseKey;
    newStore.licenseStatus = 'active';
    newStore.licenseExpiresAt = expires.toISOString();

    // 2. Create License record with all required fields
    const newLicense: License = {
      id: `lic_${Date.now()}`,
      licenseKey,
      storeId: newStore.id,
      planId: plan.id,
      planSlug: plan.slug,
      planName: plan.name,
      customerName: data.customerName,
      companyName: data.companyName || undefined,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone || undefined,
      address: data.address || 'Calle Gran Vía',
      streetNumber: data.streetNumber || '1',
      postalCode: data.postalCode || '28013',
      province: data.province || 'Madrid',
      country: data.country || 'España (ES)',
      domainOption1: data.domainOption1 || chosenDomain,
      domainOption2: data.domainOption2 || `${data.slug}.eu`,
      domainOption3: data.domainOption3 || `${data.slug}.store`,
      registeredDomain: chosenDomain,
      customerDomain: chosenDomain,
      priceMonthly: plan.priceMonthly,
      priceYearly: plan.priceYearly,
      discountPercent: totalDiscountPercent,
      status: 'active',
      billingCycle: data.billingCycle,
      amountPaid: Number(finalAmountPaid.toFixed(2)),
      discountAppliedPercent: totalDiscountPercent,
      promoCodeUsed: data.promoCode?.trim().toUpperCase() || undefined,
      issuedAt: new Date().toISOString(),
      expiresAt: expires.toISOString(),
      autoRenew: true,
    };

    this.licenses.unshift(newLicense);

    // 3. Seed starter Blog Post for the new store
    const starterPost: BlogPost = {
      id: `post_${newStore.id}_1`,
      storeId: newStore.id,
      title: `¡Bienvenidos al Blog Oficial de ${data.storeName}!`,
      slug: `bienvenidos-a-${data.slug}`,
      excerpt: `Inauguramos nuestro blog con novedades, promociones exclusivas e historias detrás de nuestros productos.`,
      content: `Estamos encantados de darles la bienvenida a **${data.storeName}**.

En este blog compartiremos las últimas tendencias, consejos de compra, tutoriales y ofertas de temporada.

### ¿Qué encontrarás aquí?
- Novedades sobre nuevos lanzamientos en nuestra tienda online.
- Guías prácticas y consejos de expertos.
- Descuentos y códigos promocionales para nuestra comunidad.

¡Gracias por acompañarnos en este viaje!`,
      coverImage: 'https://picsum.photos/seed/welcome-blog/1000/600',
      author: data.customerName,
      category: 'Noticias & Lanzamientos',
      tags: ['bienvenidos', 'tienda', 'lanzamiento', 'novedades'],
      status: 'published',
      views: 1,
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.blogPosts.push(starterPost);

    this.saveToLocalStorage();
    return { store: newStore, license: newLicense };
  }

  // ----------------------------------------------------
  // BLOG POSTS (STRICT TENANT ISOLATION: storeId MANDATORY)
  // ----------------------------------------------------
  public getBlogPostsByStore(storeId: string, status?: 'published' | 'draft'): BlogPost[] {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to query blog posts.');
    }

    let posts = this.blogPosts.filter((p) => p.storeId === storeId);
    if (status) {
      posts = posts.filter((p) => p.status === status);
    }
    return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getBlogPostById(storeId: string, postId: string): BlogPost | null {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required.');
    }
    return this.blogPosts.find((p) => p.storeId === storeId && p.id === postId) || null;
  }

  public getBlogPostBySlug(storeId: string, slug: string): BlogPost | null {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required.');
    }
    return this.blogPosts.find((p) => p.storeId === storeId && p.slug.toLowerCase() === slug.toLowerCase()) || null;
  }

  public createBlogPost(storeId: string, data: Omit<BlogPost, 'id' | 'storeId' | 'views' | 'createdAt' | 'updatedAt'>): BlogPost {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create a blog post.');
    }

    const newPost: BlogPost = {
      ...data,
      id: `post_${storeId}_${Date.now()}`,
      storeId,
      views: 0,
      publishedAt: data.status === 'published' ? new Date().toISOString() : data.publishedAt || new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.blogPosts.unshift(newPost);
    this.saveToLocalStorage();
    return newPost;
  }

  public updateBlogPost(storeId: string, postId: string, data: Partial<BlogPost>): BlogPost {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to update a blog post.');
    }

    const post = this.getBlogPostById(storeId, postId);
    if (!post) {
      throw new Error(`Artículo de blog con ID "${postId}" no encontrado en el tenant.`);
    }

    Object.assign(post, data, { updatedAt: new Date().toISOString() });
    this.saveToLocalStorage();
    return post;
  }

  public deleteBlogPost(storeId: string, postId: string): boolean {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to delete a blog post.');
    }

    const initialLen = this.blogPosts.length;
    this.blogPosts = this.blogPosts.filter((p) => !(p.storeId === storeId && p.id === postId));
    const deleted = this.blogPosts.length < initialLen;
    if (deleted) {
      this.saveToLocalStorage();
    }
    return deleted;
  }

  // ----------------------------------------------------
  // FENIX SUBASTAS (AUCTIONS) METHODS
  // ----------------------------------------------------
  public getAuctionsByStore(storeId: string): AuctionItem[] {
    if (!storeId) return [];
    return this.auctions.filter((a) => a.storeId === storeId);
  }

  public getAuctionById(storeId: string, auctionId: string): AuctionItem | undefined {
    if (!storeId) return undefined;
    return this.auctions.find((a) => a.storeId === storeId && a.id === auctionId);
  }

  public createAuction(
    storeId: string,
    data: Omit<AuctionItem, 'id' | 'storeId' | 'currentBid' | 'totalBids' | 'bidsHistory' | 'createdAt'>
  ): AuctionItem {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create an auction.');
    }

    const newAuction: AuctionItem = {
      ...data,
      id: `auc_${storeId}_${Date.now()}`,
      storeId,
      currentBid: data.startingPrice,
      totalBids: 0,
      bidsHistory: [],
      createdAt: new Date().toISOString(),
    };

    this.auctions.unshift(newAuction);
    this.saveToLocalStorage();
    return newAuction;
  }

  public placeBid(
    storeId: string,
    auctionId: string,
    bidderName: string,
    amount: number
  ): { success: boolean; auction?: AuctionItem; message: string } {
    const auction = this.getAuctionById(storeId, auctionId);
    if (!auction) {
      return { success: false, message: 'Subasta no encontrada en este tenant.' };
    }

    if (auction.status !== 'active') {
      return { success: false, message: 'Esta subasta no está activa.' };
    }

    const minRequired = auction.currentBid + (auction.minIncrement || 10);
    if (amount < minRequired) {
      return {
        success: false,
        message: `La puja debe ser de al menos ${minRequired.toFixed(2)}€ (Incremento mínimo: ${auction.minIncrement}€).`,
      };
    }

    auction.currentBid = amount;
    auction.totalBids += 1;
    auction.bidsHistory.unshift({
      id: `bid_${Date.now()}`,
      bidderName: bidderName || 'Comprador Anónimo',
      amount,
      timestamp: new Date().toISOString(),
    });

    this.saveToLocalStorage();
    return { success: true, auction, message: `¡Puja de ${amount.toFixed(2)}€ registrada con éxito!` };
  }

  public deleteAuction(storeId: string, auctionId: string): boolean {
    if (!storeId) return false;
    const initialLen = this.auctions.length;
    this.auctions = this.auctions.filter((a) => !(a.storeId === storeId && a.id === auctionId));
    const deleted = this.auctions.length < initialLen;
    if (deleted) this.saveToLocalStorage();
    return deleted;
  }

  // ----------------------------------------------------
  // FENIX INMOBILIARIA (PROPERTIES) METHODS
  // ----------------------------------------------------
  public getPropertiesByStore(storeId: string): PropertyItem[] {
    if (!storeId) return [];
    return this.properties.filter((p) => p.storeId === storeId);
  }

  public getPropertyById(storeId: string, propertyId: string): PropertyItem | undefined {
    if (!storeId) return undefined;
    return this.properties.find((p) => p.storeId === storeId && p.id === propertyId);
  }

  public createProperty(
    storeId: string,
    data: Omit<PropertyItem, 'id' | 'storeId' | 'createdAt'>
  ): PropertyItem {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create a property.');
    }

    const newProp: PropertyItem = {
      ...data,
      id: `prop_${storeId}_${Date.now()}`,
      storeId,
      createdAt: new Date().toISOString(),
    };

    this.properties.unshift(newProp);
    this.saveToLocalStorage();
    return newProp;
  }

  public deleteProperty(storeId: string, propertyId: string): boolean {
    if (!storeId) return false;
    const initialLen = this.properties.length;
    this.properties = this.properties.filter((p) => !(p.storeId === storeId && p.id === propertyId));
    const deleted = this.properties.length < initialLen;
    if (deleted) this.saveToLocalStorage();
    return deleted;
  }

  // ----------------------------------------------------
  // FENIX ANUNCIOS (CLASSIFIED ADS) METHODS
  // ----------------------------------------------------
  public getClassifiedAdsByStore(storeId: string): ClassifiedAd[] {
    if (!storeId) return [];
    return this.classifiedAds.filter((ad) => ad.storeId === storeId);
  }

  public getClassifiedAdById(storeId: string, adId: string): ClassifiedAd | undefined {
    if (!storeId) return undefined;
    return this.classifiedAds.find((ad) => ad.storeId === storeId && ad.id === adId);
  }

  public createClassifiedAd(
    storeId: string,
    data: Omit<ClassifiedAd, 'id' | 'storeId' | 'views' | 'createdAt'>
  ): ClassifiedAd {
    if (!storeId) {
      throw new Error('SECURITY VIOLATION: storeId is required to create a classified ad.');
    }

    const newAd: ClassifiedAd = {
      ...data,
      id: `ad_${storeId}_${Date.now()}`,
      storeId,
      views: 0,
      createdAt: new Date().toISOString(),
    };

    this.classifiedAds.unshift(newAd);
    this.saveToLocalStorage();
    return newAd;
  }

  public deleteClassifiedAd(storeId: string, adId: string): boolean {
    if (!storeId) return false;
    const initialLen = this.classifiedAds.length;
    this.classifiedAds = this.classifiedAds.filter((ad) => !(ad.storeId === storeId && ad.id === adId));
    const deleted = this.classifiedAds.length < initialLen;
    if (deleted) this.saveToLocalStorage();
    return deleted;
  }
}

// Global Singleton for DB
export const db = new MultiTenantDB();
