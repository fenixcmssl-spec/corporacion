import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;
  const params = await context.params;
  const orderId = params.id;

  try {
    const body = await req.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json({ error: 'El estado es obligatorio.' }, { status: 400 });
    }

    const updated = db.updateOrderStatus(storeId, orderId, status);

    return NextResponse.json({
      success: true,
      message: `Estado del pedido actualizado a "${status}".`,
      storeId,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
