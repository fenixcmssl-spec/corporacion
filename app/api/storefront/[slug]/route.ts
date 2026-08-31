import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

/**
 * GET /app/api/storefront/[slug]
 * Cara pública de la tienda de un cliente. Devuelve la configuración de la tienda, catálogo, tema y plugins activos.
 */
export async function GET(req: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const params = await context.params;
  const slug = params.slug;

  const store = db.getStoreBySlug(slug);
  if (!store) {
    return NextResponse.json(
      { error: `Tienda pública no encontrada para el slug "${slug}".` },
      { status: 404 }
    );
  }

  // Strictly filter products for this store
  const products = db.getProductsByStore(store.id).filter((p) => p.status === 'active');
  const plugins = db.getPluginsByStore(store.id).filter((p) => p.enabled);
  const translations = db.getTranslationsByStore(store.id);
  const themes = db.getThemes();
  const activeTheme = themes.find((t) => t.id === store.activeThemeId) || themes[0];

  return NextResponse.json({
    success: true,
    store,
    activeTheme,
    products,
    plugins,
    translations,
  });
}
