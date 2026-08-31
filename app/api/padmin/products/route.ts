import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

/**
 * GET /app/api/padmin/products
 * Lista los productos filtrados estrictamente por el storeId de la cabecera x-store-id.
 */
export async function GET(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  // Strict multi-tenant query: WHERE storeId = :storeId
  const products = db.getProductsByStore(storeId);

  return NextResponse.json({
    success: true,
    storeId,
    total: products.length,
    data: products,
  });
}

/**
 * POST /app/api/padmin/products
 * Crea un nuevo producto vinculado obligatoriamente al storeId del tenant.
 */
export async function POST(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  try {
    const body = await req.json();
    const { name, sku, price, description, stock, category, imageUrl, tags, featured, status, compareAtPrice } = body;

    if (!name || price === undefined) {
      return NextResponse.json(
        { error: 'El nombre y el precio son obligatorios.' },
        { status: 400 }
      );
    }

    const slug = (body.slug || name)
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const newProduct = db.createProduct(storeId, {
      name,
      sku: sku || `SKU-${Date.now().toString().slice(-6)}`,
      slug: slug || `prod-${Date.now()}`,
      description: description || '',
      price: parseFloat(price) || 0,
      compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : undefined,
      stock: parseInt(stock, 10) || 0,
      category: category || 'General',
      imageUrl: imageUrl || `https://picsum.photos/seed/${slug}/800/800`,
      tags: Array.isArray(tags) ? tags : [],
      featured: Boolean(featured),
      status: status || 'active',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Producto creado exitosamente dentro del tenant aislado.',
        storeId,
        data: newProduct,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Error al crear producto.' },
      { status: 500 }
    );
  }
}
