import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;
  const plugins = db.getPluginsByStore(storeId);

  return NextResponse.json({
    success: true,
    storeId,
    total: plugins.length,
    data: plugins,
  });
}

export async function POST(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  try {
    const body = await req.json();
    const { pluginKey, enabled, config } = body;

    if (!pluginKey || enabled === undefined) {
      return NextResponse.json(
        { error: 'pluginKey y enabled son obligatorios.' },
        { status: 400 }
      );
    }

    const updated = db.togglePlugin(storeId, pluginKey, enabled, config);

    return NextResponse.json({
      success: true,
      message: `Plugin "${pluginKey}" ${enabled ? 'activado' : 'desactivado'} correctamente.`,
      storeId,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
