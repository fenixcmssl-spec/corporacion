import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

/**
 * GET /app/api/stores
 * Endpoint de Super Admin para listar todas las tiendas/tenants y estadísticas globales de la plataforma SaaS.
 */
export async function GET() {
  const stores = db.getAllStores();

  const totalTenants = stores.length;
  // Calculate simulated MRR based on plans
  const mrrMap: Record<string, number> = {
    starter: 29,
    growth: 79,
    enterprise: 199,
  };
  const totalMRR = stores.reduce((acc, s) => acc + (mrrMap[s.plan] || 79), 0);

  return NextResponse.json({
    success: true,
    totalTenants,
    totalMRR,
    currency: 'EUR',
    data: stores,
  });
}

/**
 * POST /app/api/stores
 * Endpoint de Super Admin para provisionar un nuevo tenant en el SaaS (Onboarding).
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, slug, ownerEmail, plan, currency, defaultLanguage, customDomain, activeThemeId } = body;

    if (!name || !slug || !ownerEmail) {
      return NextResponse.json(
        { error: 'El nombre, slug y correo del propietario son obligatorios.' },
        { status: 400 }
      );
    }

    const createdStore = db.createStore({
      name,
      slug,
      ownerEmail,
      plan: plan || 'growth',
      currency: currency || 'EUR',
      defaultLanguage: defaultLanguage || 'es',
      customDomain: customDomain || undefined,
      activeThemeId: activeThemeId || 'modern-minimal',
    });

    return NextResponse.json(
      {
        success: true,
        message: `Tenant "${createdStore.name}" (${createdStore.slug}) provisionado correctamente con aislamiento lógico de base de datos.`,
        data: createdStore,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
