export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-slate-100">
        <h1 className="text-2xl font-bold text-center mb-6 text-slate-800">Acceso FenixCMS</h1>
        <form className="space-y-4">
          <input type="email" placeholder="admin@fenixcms.es" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
          <input type="password" placeholder="Contraseña" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
          <button type="button" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}
