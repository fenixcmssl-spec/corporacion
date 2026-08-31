import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;
  const lang = req.nextUrl.searchParams.get('lang') || undefined;

  const translations = db.getTranslationsByStore(storeId, lang);

  return NextResponse.json({
    success: true,
    storeId,
    total: translations.length,
    data: translations,
  });
}

export async function POST(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  try {
    const body = await req.json();
    const { entityType, entityId, lang, field, translatedText } = body;

    if (!entityType || !entityId || !lang || !field || translatedText === undefined) {
      return NextResponse.json(
        { error: 'Campos requeridos: entityType, entityId, lang, field, translatedText' },
        { status: 400 }
      );
    }

    const saved = db.saveTranslation(storeId, {
      entityType,
      entityId,
      lang,
      field,
      translatedText,
    });

    return NextResponse.json({
      success: true,
      message: 'Traducción guardada con éxito.',
      storeId,
      data: saved,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
