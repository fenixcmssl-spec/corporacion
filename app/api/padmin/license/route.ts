import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const license = db.getLicenseByStoreId(storeId);
    const store = db.getStoreById(storeId);

    if (!license && store?.plan) {
      const planSlug = store.plan;
      const isEnt = planSlug === 'enterprise';
      const isGrowth = planSlug === 'growth';

      // Return fallback license info with full structure
      return NextResponse.json({
        success: true,
        data: {
          id: `lic_${store.id}`,
          licenseKey: store.licenseKey || `FX-AUTO-${store.plan.toUpperCase()}-${store.id.slice(-4)}`,
          storeId: store.id,
          planId: isEnt ? 'plan_enterprise' : isGrowth ? 'plan_growth' : 'plan_starter',
          planSlug: store.plan,
          planName: isEnt ? 'Enterprise Ultimate SaaS' : isGrowth ? 'Growth Pro Multi-Store & AI' : 'Starter Tienda & Blog',
          customerName: store.name || 'Propietario Fenix Store',
          companyName: `${store.name} Corp`,
          customerEmail: store.ownerEmail || 'admin@fenixstore.com',
          customerPhone: store.whatsappNumber || '+34 600 000 000',
          address: 'Calle Mayor / Paseo Principal',
          streetNumber: '12',
          postalCode: '28001',
          province: 'Madrid',
          country: 'España (ES)',
          domainOption1: store.customDomain || `${store.slug}.fenixcms.store`,
          domainOption2: `${store.slug}.eu`,
          domainOption3: `${store.slug}.com`,
          registeredDomain: store.customDomain || `${store.slug}.fenixcms.store`,
          customerDomain: store.customDomain || `${store.slug}.fenixcms.store`,
          priceMonthly: isEnt ? 99.00 : isGrowth ? 49.00 : 19.00,
          priceYearly: isEnt ? 920.00 : isGrowth ? 460.00 : 180.00,
          discountPercent: isEnt ? 30 : isGrowth ? 25 : 15,
          status: store.licenseStatus || 'active',
          billingCycle: 'yearly',
          amountPaid: isEnt ? 644.00 : isGrowth ? 345.00 : 153.00,
          discountAppliedPercent: isEnt ? 30 : isGrowth ? 25 : 15,
          promoCodeUsed: isEnt ? 'VIPENTERPRISE' : 'PRO25',
          issuedAt: store.createdAt || '2026-01-01T00:00:00Z',
          expiresAt: store.licenseExpiresAt || '2027-01-01T00:00:00Z',
          autoRenew: true,
        },
      });
    }

    return NextResponse.json({ success: true, data: license });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const license = db.getLicenseByStoreId(storeId);
    if (!license) {
      return NextResponse.json({ success: false, error: 'Licencia no encontrada para este tenant' }, { status: 404 });
    }

    const updated = db.updateLicense(license.id, body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
