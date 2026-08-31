import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  
  // Obtenemos el dominio que el usuario escribió en el navegador
  let hostname = req.headers.get('host') || '';
  
  // Limpiamos el "www." para estandarizar
  hostname = hostname.replace('www.', '');

  // Comprobamos si es tu dominio principal (el SaaS)
  const isMainDomain = hostname === 'fenixcms.es' || hostname.includes('localhost');

  // Dejamos pasar libremente las peticiones internas, APIs y el panel de admin
  if (
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/_next') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/login')
  ) {
    return NextResponse.next();
  }

  // LA MAGIA: Si NO es tu dominio principal, es la tienda de un cliente.
  // Reescribimos la ruta internamente (sin cambiar la URL del navegador)
  if (!isMainDomain) {
    return NextResponse.rewrite(new URL(`/storefront/${hostname}${url.pathname}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
