import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;
  const params = await context.params;
  const productId = params.id;

  try {
    const body = await req.json();
    const updated = db.updateProduct(storeId, productId, body);

    return NextResponse.json({
      success: true,
      message: 'Producto actualizado dentro del tenant.',
      storeId,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;
  const params = await context.params;
  const productId = params.id;

  try {
    const deleted = db.deleteProduct(storeId, productId);
    if (!deleted) {
      return NextResponse.json({ error: 'Producto no encontrado o no pertenece a esta tienda.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Producto eliminado correctamente.',
      storeId,
      productId,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
