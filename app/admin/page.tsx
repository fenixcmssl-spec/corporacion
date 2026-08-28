export default function AdminDashboard() {
  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-normal text-slate-800">Escritorio</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 border border-slate-200 shadow-sm rounded-md border-t-4 border-t-blue-600">
          <h3 className="text-slate-500 text-sm mb-1">Entradas</h3>
          <p className="text-3xl font-light text-slate-800">12</p>
        </div>
        <div className="bg-white p-6 border border-slate-200 shadow-sm rounded-md border-t-4 border-t-orange-500">
          <h3 className="text-slate-500 text-sm mb-1">Páginas</h3>
          <p className="text-3xl font-light text-slate-800">5</p>
        </div>
        <div className="bg-white p-6 border border-slate-200 shadow-sm rounded-md border-t-4 border-t-emerald-500">
          <h3 className="text-slate-500 text-sm mb-1">Usuarios</h3>
          <p className="text-3xl font-light text-slate-800">1</p>
        </div>
        <div className="bg-white p-6 border border-slate-200 shadow-sm rounded-md border-t-4 border-t-purple-600">
          <h3 className="text-slate-500 text-sm mb-1">Módulos Activos</h3>
          <p className="text-3xl font-light text-slate-800">6</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 shadow-sm rounded-md p-6">
        <h2 className="text-lg font-medium text-slate-800 mb-4 border-b border-slate-100 pb-2">Actividad Reciente</h2>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span> Sistema inicializado correctamente (Hace 1 min)</li>
          <li className="flex items-center"><span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span> Base de datos PostgreSQL conectada (Hace 5 min)</li>
        </ul>
      </div>
    </div>
  );
}
