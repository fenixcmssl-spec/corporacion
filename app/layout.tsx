import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'FenixCMS SaaS Multi-Tenant | Next-Gen E-Commerce & CMS',
  description: 'Enterprise Multi-tenant, Multi-domain, Multilingual E-Commerce SaaS & CMS with strict storeId isolation, WooCommerce-inspired /padmin, dynamic themes, plugins ecosystem, and Next.js Route Handlers.',
  openGraph: {
    title: 'FenixCMS SaaS Multi-Tenant | Next-Gen E-Commerce & CMS',
    description: 'Enterprise Multi-tenant, Multi-domain, Multilingual E-Commerce SaaS & CMS with strict storeId isolation, WooCommerce-inspired /padmin, dynamic themes, plugins ecosystem, and Next.js Route Handlers.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FenixCMS SaaS Multi-Tenant | Next-Gen E-Commerce & CMS',
    description: 'Enterprise Multi-tenant, Multi-domain, Multilingual E-Commerce SaaS & CMS with strict storeId isolation, WooCommerce-inspired /padmin, dynamic themes, plugins ecosystem, and Next.js Route Handlers.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
