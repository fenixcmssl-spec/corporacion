import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const licenses = db.getLicenses();
    return NextResponse.json({ success: true, data: licenses });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, action, status, months, updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID de licencia requerido' }, { status: 400 });
    }

    if (action === 'update_status' && status) {
      const updated = db.updateLicenseStatus(id, status);
      return NextResponse.json({ success: true, data: updated });
    }

    if (action === 'extend') {
      const updated = db.extendLicense(id, months || 12);
      return NextResponse.json({ success: true, data: updated });
    }

    if (action === 'update_fields' && updates) {
      const updated = db.updateLicense(id, updates);
      return NextResponse.json({ success: true, data: updated });
    }

    // Direct updates object fallback
    if (updates || body.registeredDomain || body.address || body.customerName) {
      const payload = updates || body;
      delete payload.id;
      delete payload.action;
      const updated = db.updateLicense(id, payload);
      return NextResponse.json({ success: true, data: updated });
    }

    return NextResponse.json({ success: false, error: 'Acción no soportada' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
