import { NextRequest, NextResponse } from 'next/server';
import { db } from './db';

export interface TenantContext {
  storeId: string;
  store: NonNullable<ReturnType<typeof db.getStoreById>>;
}

/**
 * Validates the tenant isolation header `x-store-id`.
 * Returns the tenant context or a structured 401/403 HTTP response.
 */
export function validateTenantRequest(req: NextRequest): { context?: TenantContext; errorResponse?: NextResponse } {
  const storeId = req.headers.get('x-store-id');

  if (!storeId || storeId.trim() === '') {
    return {
      errorResponse: NextResponse.json(
        {
          error: 'VIOLACIÓN DE AISLAMIENTO MULTI-TENANT: Cabecera "x-store-id" requerida.',
          rule: 'Regla de Oro #1: Absolutamente ninguna consulta en /padmin puede ejecutarse sin filtrar por storeId.',
          code: 'TENANT_ISOLATION_FAILED',
          timestamp: new Date().toISOString(),
        },
        { status: 403 }
      ),
    };
  }

  const store = db.getStoreById(storeId);
  if (!store) {
    return {
      errorResponse: NextResponse.json(
        {
          error: `TIENDA NO ENCONTRADA: No existe ninguna tienda con storeId "${storeId}".`,
          code: 'STORE_NOT_FOUND',
          timestamp: new Date().toISOString(),
        },
        { status: 404 }
      ),
    };
  }

  return {
    context: {
      storeId,
      store,
    },
  };
}
