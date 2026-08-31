// Prisma Schema representation for FenixCMS Multi-tenant SaaS
// Tech Stack: Next.js 16+, PostgreSQL, Prisma ORM, PM2, TypeScript

export const PRISMA_SCHEMA_STRING = `
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ----------------------------------------------------
// 1. TENANT ENTITY (THE CORE ISOLATION ROOT)
// ----------------------------------------------------
model Store {
  id              String         @id @default(cuid())
  name            String
  slug            String         @unique
  customDomain    String?        @unique
  ownerEmail      String
  plan            String         @default("growth") // starter, growth, enterprise
  currency        String         @default("EUR")
  defaultLanguage String         @default("es")
  supportedLangs  String[]       @default(["es", "en", "it", "fr", "de"])
  logoUrl         String?
  description     String?
  bannerText      String?
  primaryColor    String         @default("#2563eb")
  activeThemeId   String         @default("modern-minimal")
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  // Multi-tenant relations (Cascade on delete)
  products        Product[]
  orders          Order[]
  categories      Category[]
  plugins         StorePlugin[]
  translations    StoreTranslation[]
  settings        StoreSetting?
}

// ----------------------------------------------------
// 2. PRODUCT ENTITY (STRICTLY SCOPED BY storeId)
// ----------------------------------------------------
model Product {
  id              String         @id @default(cuid())
  storeId         String
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  sku             String
  name            String
  slug            String
  description     String
  price           Float
  compareAtPrice  Float?
  stock           Int            @default(0)
  imageUrl        String
  category        String         @default("General")
  tags            String[]       @default([])
  featured        Boolean        @default(false)
  status          String         @default("active") // active, draft, archived
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  orderItems      OrderItem[]

  @@unique([storeId, sku])
  @@unique([storeId, slug])
  @@index([storeId])
}

// ----------------------------------------------------
// 3. ORDER ENTITY (STRICTLY SCOPED BY storeId)
// ----------------------------------------------------
model Order {
  id              String         @id @default(cuid())
  storeId         String
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  orderNumber     String
  customerName    String
  customerEmail   String
  customerPhone   String?
  shippingAddress String
  totalAmount     Float
  subtotal        Float
  taxAmount       Float          @default(0)
  shippingAmount  Float          @default(0)
  currency        String         @default("EUR")
  status          String         @default("pending") // pending, processing, completed, cancelled
  paymentStatus   String         @default("paid")    // paid, pending, failed
  paymentMethod   String         @default("stripe")
  notes           String?
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  items           OrderItem[]

  @@index([storeId])
  @@index([storeId, createdAt])
}

model OrderItem {
  id              String         @id @default(cuid())
  orderId         String
  order           Order          @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productId       String?
  product         Product?       @relation(fields: [productId], references: [id], onDelete: SetNull)
  productName     String
  price           Float
  quantity        Int
  subtotal        Float
}

// ----------------------------------------------------
// 4. CATEGORY & TAXONOMIES
// ----------------------------------------------------
model Category {
  id              String         @id @default(cuid())
  storeId         String
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  name            String
  slug            String
  imageUrl        String?

  @@unique([storeId, slug])
  @@index([storeId])
}

// ----------------------------------------------------
// 5. PLUGINS & EXTENSIONS (TENANT-SPECIFIC)
// ----------------------------------------------------
model StorePlugin {
  id              String         @id @default(cuid())
  storeId         String
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  pluginKey       String         // ai_seo, whatsapp_chat, stripe_gateway, pixel_tracker, multilingual, reviews, coupons
  enabled         Boolean        @default(false)
  configJson      String         @default("{}")
  updatedAt       DateTime       @updatedAt

  @@unique([storeId, pluginKey])
  @@index([storeId])
}

// ----------------------------------------------------
// 6. MULTILINGUAL TRANSLATIONS
// ----------------------------------------------------
model StoreTranslation {
  id              String         @id @default(cuid())
  storeId         String
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  entityType      String         // product, category, store_ui, navigation
  entityId        String         // specific product ID or translation key
  lang            String         // es, en, it, fr, de, etc.
  field           String         // name, description, title, buttonText
  translatedText  String
  updatedAt       DateTime       @updatedAt

  @@unique([storeId, entityType, entityId, lang, field])
  @@index([storeId])
}

// ----------------------------------------------------
// 7. STORE SETTINGS & CUSTOM DOMAINS
// ----------------------------------------------------
model StoreSetting {
  id              String         @id @default(cuid())
  storeId         String         @unique
  store           Store          @relation(fields: [storeId], references: [id], onDelete: Cascade)
  taxRatePercent  Float          @default(21.0)
  shippingCost    Float          @default(4.99)
  freeShippingMin Float          @default(50.0)
  whatsappNumber  String?
  seoTitle        String?
  seoDescription  String?
  analyticsId     String?
  customCss       String?
}
`;
