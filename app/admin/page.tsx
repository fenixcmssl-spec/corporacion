"use client";

import React, { useState, useEffect } from 'react';
import { SuperAdminDashboard } from '@/components/super-admin/SuperAdminDashboard';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [stores, setStores] = useState<any[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchRealStores = async () => {
    try {
      const res = await fetch('/api/stores');
      if (res.ok) {
        const json = await res.json();
        setStores(json.data || json || []);
      }
    } catch (error) {
      console.error("Error al conectar con DB:", error);
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchRealStores();
  }, [isLoggedIn]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    
    try {
      // Conectamos con el cerebro de autenticación
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        setIsLoggedIn(true);
      } else {
        setErrorMsg("Credenciales incorrectas. Acceso denegado.");
      }
    } catch (err) {
      setErrorMsg("Error de conexión con el servidor.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-slate-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">FenixCMS</h1>
            <p className="text-slate-500 mt-2">Acceso a Super Administración</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            {errorMsg && (
              <div className="p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm text-center font-medium">
                {errorMsg}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@fenixcms.es" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" required />
            </div>
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors mt-4">
              Acceder al Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <SuperAdminDashboard 
      stores={stores} 
      themes={[]} 
      onSelectStoreAndGoPadmin={(storeId) => console.log("Ir admin cliente:", storeId)}
      onSelectStoreAndGoStorefront={(storeId) => console.log("Ir web cliente:", storeId)}
      onOpenCreateStoreModal={() => fetchRealStores()}
    />
  );
}
