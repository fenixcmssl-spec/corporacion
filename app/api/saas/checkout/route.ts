import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      planId,
      billingCycle = 'yearly',
      promoCode,
      customerName,
      companyName,
      customerEmail,
      customerPhone,
      address,
      streetNumber,
      postalCode,
      province,
      country,
      domainOption1,
      domainOption2,
      domainOption3,
      registeredDomain,
      storeName,
      slug,
      customDomain,
      currency,
      primaryColor,
      activeThemeId,
    } = body;

    if (!planId || !customerName || !customerEmail || !storeName || !slug) {
      return NextResponse.json(
        { success: false, error: 'Por favor completa todos los campos requeridos (Plan, Nombre, Email, Nombre de Tienda, Subdominio).' },
        { status: 400 }
      );
    }

    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!cleanSlug) {
      return NextResponse.json(
        { success: false, error: 'El subdominio/slug no es válido. Usa solo letras y números.' },
        { status: 400 }
      );
    }

    const result = db.purchaseLicense({
      planId,
      billingCycle,
      promoCode,
      customerName,
      companyName,
      customerEmail,
      customerPhone,
      address,
      streetNumber,
      postalCode,
      province,
      country,
      domainOption1,
      domainOption2,
      domainOption3,
      registeredDomain,
      storeName,
      slug: cleanSlug,
      customDomain: customDomain?.trim() || domainOption1?.trim() || undefined,
      currency: currency || 'EUR',
      primaryColor: primaryColor || '#2563eb',
      activeThemeId: activeThemeId || 'modern-minimal',
    });

    return NextResponse.json({
      success: true,
      message: '¡Licencia activada con éxito y tienda + blog aprovisionados!',
      data: {
        store: result.store,
        license: result.license,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
