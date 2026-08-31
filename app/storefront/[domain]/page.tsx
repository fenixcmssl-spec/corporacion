export default async function TenantStorefront({ params }: { params: Promise<{ domain: string }> }) {
  // Ahora TypeScript sabe que params es una Promesa y nos deja hacer el await
  const { domain } = await params;
  
  let negocio = "Tienda SaaS Genérica";
  let color = "bg-slate-100 text-slate-800";
  
  if (domain.includes('latotaltienda.com')) {
    negocio = "E-Commerce (Modo Tienda Online)";
    color = "bg-blue-600 text-white";
  } else if (domain.includes('latotaltienda.es')) {
    negocio = "Subastas (Modo Puja / eBay)";
    color = "bg-amber-500 text-white";
  } else if (domain.includes('latotaltienda.net')) {
    negocio = "Directorio de Anuncios (Modo Clasificados)";
    color = "bg-emerald-600 text-white";
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 ${color}`}>
      <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 text-center shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight drop-shadow-md">{domain}</h1>
        <p className="text-xl font-medium mb-6">Motor Activo: {negocio}</p>
        <div className="inline-block px-4 py-2 bg-black/30 rounded-lg text-sm font-semibold tracking-wider uppercase border border-white/10">
          FenixCMS SaaS Core
        </div>
      </div>
    </div>
  );
}
