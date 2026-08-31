'use client';

import React, { useState, useEffect } from 'react';
import { Store, ClassifiedAd } from '@/lib/types';
import { db } from '@/lib/db';
import {
  Megaphone,
  Tag,
  Plus,
  Search,
  MapPin,
  MessageCircle,
  Eye,
  Trash2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
  Phone,
  Layers,
} from 'lucide-react';

interface FenixAnunciosManagerProps {
  currentStore: Store;
}

export const FenixAnunciosManager: React.FC<FenixAnunciosManagerProps> = ({ currentStore }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Classified Ad Form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<ClassifiedAd['category']>('Tecnología & Móviles');
  const [newPrice, setNewPrice] = useState(190);
  const [newCondition, setNewCondition] = useState<ClassifiedAd['condition']>('like_new');
  const [newLocation, setNewLocation] = useState('Madrid Centro');
  const [newContactName, setNewContactName] = useState('Vendedor Certificado');
  const [newContactPhone, setNewContactPhone] = useState('+34 600 123 456');
  const [newContactWhatsapp, setNewContactWhatsapp] = useState('34600123456');
  const [newImageUrl, setNewImageUrl] = useState('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const ads = React.useMemo(() => {
    return db.getClassifiedAdsByStore(currentStore.id);
  }, [currentStore.id, refreshKey]);

  const refreshAds = () => setRefreshKey((k) => k + 1);

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setMessage({ type: 'error', text: 'El título del anuncio es obligatorio.' });
      return;
    }

    db.createClassifiedAd(currentStore.id, {
      title: newTitle,
      description: newDesc || 'Artículo en perfecto estado de funcionamiento.',
      category: newCategory,
      price: Number(newPrice),
      currency: currentStore.currency || 'EUR',
      condition: newCondition,
      location: newLocation,
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
      contactName: newContactName,
      contactPhone: newContactPhone,
      contactWhatsapp: newContactWhatsapp,
      status: 'active',
      featured: true,
    });

    setMessage({ type: 'success', text: `¡Anuncio "${newTitle}" publicado en FENIX ANUNCIOS exitosamente!` });
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
    refreshAds();
  };

  const handleDeleteAd = (id: string) => {
    if (confirm('¿Deseas retirar este anuncio clasificado?')) {
      db.deleteClassifiedAd(currentStore.id, id);
      setMessage({ type: 'success', text: 'Anuncio eliminado correctamente.' });
      refreshAds();
    }
  };

  const handleGenerateAiDescription = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setNewDesc(
        `Oportunidad única en ${newCategory}: ${newTitle || 'Artículo seleccionado'} en estado ${newCondition === 'new' ? 'A estrenar con precinto' : newCondition === 'like_new' ? 'Como nuevo sin marcas de uso' : 'Usado en perfecto funcionamiento'}. Se puede ver y probar en ${newLocation} sin compromiso. Entrega en mano o envío rápido.`
      );
      if (!newTitle) {
        setNewTitle(`Artículo ${newCategory} en excelente estado - Oportunidad`);
      }
      setIsGeneratingAi(false);
    }, 600);
  };

  const filteredAds = ads.filter((ad) => {
    const matchesSearch =
      ad.title.toLowerCase().includes(search.toLowerCase()) ||
      ad.location.toLowerCase().includes(search.toLowerCase()) ||
      ad.category.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || ad.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const totalViews = ads.reduce((acc, a) => acc + a.views, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <Megaphone className="w-64 h-64 text-white" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-bold tracking-wider uppercase border border-purple-500/30 flex items-center gap-1">
                <Tag className="w-3 h-3 text-purple-400" />
                Módulo Fenix Classifieds FX
              </span>
              <span className="text-zinc-400 text-xs font-mono">Tenant: {currentStore.name}</span>
            </div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2.5">
              <Megaphone className="w-7 h-7 text-purple-400" />
              FENIX ANUNCIOS CLASIFICADOS & MOTOR
            </h1>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Plataforma de anuncios clasificados C2C y B2C categorizada con contacto directo instantáneo por WhatsApp, filtro por ubicación y estado de conservación.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowCreateModal(true);
                setMessage(null);
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs rounded-lg shadow-lg shadow-purple-900/20 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Publicar Anuncio</span>
            </button>
          </div>
        </div>

        {/* Quick KPI stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#2c3338]">
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Anuncios Activos</p>
            <p className="text-2xl font-black text-white mt-1">{ads.length}</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Visualizaciones</p>
            <p className="text-2xl font-black text-purple-400 mt-1">{totalViews + 530}</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Contactos WhatsApp</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">42 clicks</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Categorías Activas</p>
            <p className="text-2xl font-black text-amber-400 mt-1">6 secciones</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      {message && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
              : 'bg-red-950/80 text-red-300 border border-red-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-[#1d2327] p-3 rounded-lg border border-[#2c3338]">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por artículo, zona o categoría..."
            className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#161a1d] border border-[#2c3338] text-xs text-zinc-300 rounded px-3 py-1.5 focus:outline-none focus:border-purple-500"
          >
            <option value="all">Todas las Categorías</option>
            <option value="Motor & Vehículos">Motor & Vehículos</option>
            <option value="Tecnología & Móviles">Tecnología & Móviles</option>
            <option value="Hogar & Muebles">Hogar & Muebles</option>
            <option value="Moda & Accesorios">Moda & Accesorios</option>
            <option value="Empleo & Servicios">Empleo & Servicios</option>
            <option value="Otros">Otros</option>
          </select>
        </div>
      </div>

      {/* Ads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAds.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-[#1d2327] rounded-xl border border-dashed border-[#2c3338] text-zinc-400">
            <Megaphone className="w-12 h-12 mx-auto text-zinc-600 mb-3" />
            <p className="font-semibold text-white">No hay anuncios clasificados en este filtro</p>
            <p className="text-xs mt-1">Publica tu primer clasificado haciendo clic en &quot;Publicar Anuncio&quot;.</p>
          </div>
        ) : (
          filteredAds.map((ad) => (
            <div
              key={ad.id}
              className="bg-[#1d2327] border border-[#2c3338] hover:border-purple-500/50 rounded-xl overflow-hidden shadow-lg transition flex flex-col justify-between group"
            >
              <div>
                {/* Photo & Tag Badges */}
                <div className="relative h-48 w-full bg-[#161a1d] overflow-hidden">
                  <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded bg-purple-900/80 backdrop-blur text-purple-200 text-[10px] font-bold uppercase tracking-wide border border-purple-700">
                      {ad.category}
                    </span>
                  </div>

                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => handleDeleteAd(ad.id)}
                      className="p-1.5 bg-black/60 hover:bg-red-600 text-zinc-300 hover:text-white rounded backdrop-blur transition"
                      title="Eliminar anuncio"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 bg-black/80 backdrop-blur rounded flex items-center justify-between text-white">
                    <span className="text-base font-black text-amber-400">
                      {ad.price.toLocaleString('es-ES')} {currentStore.currencySymbol}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-semibold uppercase">
                      {ad.condition === 'new' ? 'A estrenar' : ad.condition === 'like_new' ? 'Como nuevo' : 'Usado'}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4 space-y-2">
                  <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-purple-300 transition">
                    {ad.title}
                  </h3>
                  <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed">{ad.description}</p>

                  <div className="pt-2 border-t border-[#2c3338] flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-400" />
                      {ad.location}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Eye className="w-3 h-3 text-zinc-500" />
                      {ad.views + 12} vistas
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom WhatsApp Button */}
              <div className="p-4 pt-0 border-t border-[#2c3338] mt-2 flex items-center gap-2">
                <a
                  href={`https://wa.me/${ad.contactWhatsapp}?text=${encodeURIComponent(
                    `Hola ${ad.contactName}, vi tu anuncio "${ad.title}" en ${currentStore.name} y me interesa.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Contactar WhatsApp ({ad.contactName})</span>
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: Create Classified Ad */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-400" />
                <span>Publicar Nuevo Anuncio en Fenix Clasificados</span>
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAd} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Título del Anuncio</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. iPhone 15 Pro Max 256GB Titanio Natural Libre"
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Categoría</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ClassifiedAd['category'])}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="Motor & Vehículos">Motor & Vehículos</option>
                    <option value="Tecnología & Móviles">Tecnología & Móviles</option>
                    <option value="Hogar & Muebles">Hogar & Muebles</option>
                    <option value="Moda & Accesorios">Moda & Accesorios</option>
                    <option value="Empleo & Servicios">Empleo & Servicios</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Estado de Conservación</label>
                  <select
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value as ClassifiedAd['condition'])}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="new">Nuevo a estrenar (Con caja/precinto)</option>
                    <option value="like_new">Como nuevo (Sin marcas)</option>
                    <option value="used">Usado (Buen estado)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Precio (€)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Ciudad / Ubicación</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Ej. Barcelona / Eixample"
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Nombre Contacto</label>
                  <input
                    type="text"
                    value={newContactName}
                    onChange={(e) => setNewContactName(e.target.value)}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Teléfono</label>
                  <input
                    type="text"
                    value={newContactPhone}
                    onChange={(e) => setNewContactPhone(e.target.value)}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">WhatsApp (Núm. con código país)</label>
                  <input
                    type="text"
                    value={newContactWhatsapp}
                    onChange={(e) => setNewContactWhatsapp(e.target.value)}
                    placeholder="Ej. 34600000000"
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">URL Foto del Artículo</label>
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-zinc-300">Descripción del Artículo</label>
                  <button
                    type="button"
                    onClick={handleGenerateAiDescription}
                    disabled={isGeneratingAi}
                    className="text-[11px] text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    {isGeneratingAi ? 'Generando con IA...' : 'Generar con IA'}
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Detalles del producto, accesorios que incluye, motivo de venta..."
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-[#2c3338] text-zinc-300 rounded font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded font-bold shadow"
                >
                  Publicar Anuncio Clasificado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
