import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId, store } = validation.context!;
  const themes = db.getThemes();

  return NextResponse.json({
    success: true,
    storeId,
    store,
    availableThemes: themes,
  });
}

export async function PUT(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  try {
    const body = await req.json();
    const updated = db.updateStore(storeId, body);

    return NextResponse.json({
      success: true,
      message: 'Configuración de la tienda guardada correctamente.',
      storeId,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
