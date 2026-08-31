'use client';

import React, { useState, useEffect } from 'react';
import { Store, PropertyItem } from '@/lib/types';
import { db } from '@/lib/db';
import {
  Building2,
  Home,
  Plus,
  Search,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Car,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
  Trash2,
  ExternalLink,
  Shield,
  Eye,
} from 'lucide-react';

interface FenixInmobiliariaManagerProps {
  currentStore: Store;
}

export const FenixInmobiliariaManager: React.FC<FenixInmobiliariaManagerProps> = ({ currentStore }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState('');
  const [opFilter, setOpFilter] = useState<'all' | 'sale' | 'rent'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Property Form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newType, setNewType] = useState<PropertyItem['type']>('apartment');
  const [newOperation, setNewOperation] = useState<'sale' | 'rent'>('sale');
  const [newPrice, setNewPrice] = useState(350000);
  const [newArea, setNewArea] = useState(110);
  const [newBeds, setNewBeds] = useState(2);
  const [newBaths, setNewBaths] = useState(2);
  const [newParking, setNewParking] = useState(1);
  const [newLocation, setNewLocation] = useState('Zona Residencial / Centro');
  const [newAddress, setNewAddress] = useState('Avenida Principal 120');
  const [newImageUrl, setNewImageUrl] = useState('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80');
  const [newAmenities, setNewAmenities] = useState('Terraza, Ascensor, Calefacción, Aire Acondicionado');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const properties = React.useMemo(() => {
    return db.getPropertiesByStore(currentStore.id);
  }, [currentStore.id, refreshKey]);

  const refreshProperties = () => setRefreshKey((k) => k + 1);

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setMessage({ type: 'error', text: 'El título de la propiedad es requerido.' });
      return;
    }

    const amenitiesArray = newAmenities
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

    db.createProperty(currentStore.id, {
      title: newTitle,
      description: newDesc || 'Inmueble exclusivo con excelentes calidades.',
      type: newType,
      operation: newOperation,
      price: Number(newPrice),
      currency: currentStore.currency || 'EUR',
      areaM2: Number(newArea),
      bedrooms: Number(newBeds),
      bathrooms: Number(newBaths),
      parkingSpots: Number(newParking),
      location: newLocation,
      address: newAddress,
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      amenities: amenitiesArray.length > 0 ? amenitiesArray : ['Terraza', 'Ascensor'],
      featured: true,
      status: 'available',
    });

    setMessage({ type: 'success', text: `¡Propiedad "${newTitle}" registrada en FENIX INMOBILIARIA con éxito!` });
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
    refreshProperties();
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm('¿Eliminar esta propiedad de tu cartera inmobiliaria?')) {
      db.deleteProperty(currentStore.id, id);
      setMessage({ type: 'success', text: 'Propiedad eliminada correctamente.' });
      refreshProperties();
    }
  };

  const handleGenerateAiDescription = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setNewDesc(
        `Espectacular inmueble ${newType === 'penthouse' ? 'ático' : newType === 'villa' ? 'villa' : 'apartamento'} ubicado en la prestigiosa zona de ${newLocation}. Dispone de ${newArea} m² cuidadosamente distribuidos, ${newBeds} dormitorios con armarios empotrados, ${newBaths} baños de diseño contemporáneo y acabados de primera calidad. Excelente orientación y luminosidad natural.`
      );
      if (!newTitle) {
        setNewTitle(
          `${newType.toUpperCase()} Exclusivo de ${newArea}m² en ${newLocation}`
        );
      }
      setIsGeneratingAi(false);
    }, 600);
  };

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.type.toLowerCase().includes(search.toLowerCase());
    const matchesOp = opFilter === 'all' || p.operation === opFilter;
    const matchesType = typeFilter === 'all' || p.type === typeFilter;
    return matchesSearch && matchesOp && matchesType;
  });

  const totalVenta = properties.filter((p) => p.operation === 'sale').length;
  const totalAlquiler = properties.filter((p) => p.operation === 'rent').length;
  const valorTotalCartera = properties
    .filter((p) => p.operation === 'sale')
    .reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <Building2 className="w-64 h-64 text-white" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold tracking-wider uppercase border border-blue-500/30 flex items-center gap-1">
                <Home className="w-3 h-3 text-blue-400" />
                Módulo Fenix Real Estate FX
              </span>
              <span className="text-zinc-400 text-xs font-mono">Tenant: {currentStore.name}</span>
            </div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2.5">
              <Building2 className="w-7 h-7 text-blue-400" />
              FENIX INMOBILIARIA & CARTERA DE PROPIEDADES
            </h1>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Gestor inmobiliario profesional para agencias y promotores: fichas técnicas detalladas (m², dormitorios, baños, comodidades), tours virtuales y filtros de venta o alquiler.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowCreateModal(true);
                setMessage(null);
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir Propiedad</span>
            </button>
          </div>
        </div>

        {/* Quick KPI stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#2c3338]">
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">En Venta</p>
            <p className="text-2xl font-black text-white mt-1">{totalVenta} inmuebles</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">En Alquiler</p>
            <p className="text-2xl font-black text-blue-400 mt-1">{totalAlquiler} inmuebles</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Valor Cartera Venta</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">
              {valorTotalCartera.toLocaleString('es-ES')} {currentStore.currencySymbol}
            </p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Visitas & Leads</p>
            <p className="text-2xl font-black text-amber-400 mt-1">38 consultas</p>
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
            placeholder="Buscar por ciudad, tipo o título..."
            className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          {/* Operation Filter */}
          <div className="flex items-center bg-[#161a1d] p-1 rounded-md border border-[#2c3338]">
            {(['all', 'sale', 'rent'] as const).map((op) => (
              <button
                key={op}
                onClick={() => setOpFilter(op)}
                className={`px-3 py-1 text-xs rounded font-medium transition ${
                  opFilter === op ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {op === 'all' ? 'Todos' : op === 'sale' ? 'Venta' : 'Alquiler'}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#161a1d] border border-[#2c3338] text-xs text-zinc-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Todos los Tipos</option>
            <option value="apartment">Apartamentos</option>
            <option value="penthouse">Áticos</option>
            <option value="villa">Villas / Chalets</option>
            <option value="house">Casas</option>
            <option value="commercial">Locales Comerciales</option>
          </select>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-[#1d2327] rounded-xl border border-dashed border-[#2c3338] text-zinc-400">
            <Building2 className="w-12 h-12 mx-auto text-zinc-600 mb-3" />
            <p className="font-semibold text-white">No hay inmuebles con los filtros seleccionados</p>
            <p className="text-xs mt-1">Registra tu primer inmueble haciendo clic en &quot;Añadir Propiedad&quot;.</p>
          </div>
        ) : (
          filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="bg-[#1d2327] border border-[#2c3338] hover:border-blue-500/50 rounded-xl overflow-hidden shadow-lg transition flex flex-col justify-between group"
            >
              <div>
                {/* Photo & Tag Badges */}
                <div className="relative h-52 w-full bg-[#161a1d] overflow-hidden">
                  <img
                    src={prop.imageUrl}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        prop.operation === 'sale' ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white'
                      }`}
                    >
                      {prop.operation === 'sale' ? 'En Venta' : 'En Alquiler'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur text-zinc-200 text-[10px] font-bold uppercase tracking-wide border border-zinc-700">
                      {prop.type}
                    </span>
                  </div>

                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => handleDeleteProperty(prop.id)}
                      className="p-1.5 bg-black/60 hover:bg-red-600 text-zinc-300 hover:text-white rounded backdrop-blur transition"
                      title="Eliminar propiedad"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 bg-black/80 backdrop-blur rounded flex items-center justify-between text-white">
                    <span className="text-base font-black text-emerald-400">
                      {prop.price.toLocaleString('es-ES')} {currentStore.currencySymbol}
                      {prop.operation === 'rent' && <span className="text-xs font-normal text-zinc-400">/mes</span>}
                    </span>
                    <span className="text-xs text-zinc-300 flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5 text-blue-400" />
                      {prop.areaM2} m²
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-blue-300 transition">
                      {prop.title}
                    </h3>
                    <p className="text-zinc-400 text-xs flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                      <span className="truncate">{prop.location}</span>
                    </p>
                  </div>

                  {/* Specs: Bedrooms, Bathrooms, Parking */}
                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#2c3338] text-center text-xs">
                    <div className="flex items-center justify-center gap-1.5 text-zinc-300">
                      <Bed className="w-3.5 h-3.5 text-blue-400" />
                      <span>{prop.bedrooms} Hab</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-zinc-300">
                      <Bath className="w-3.5 h-3.5 text-blue-400" />
                      <span>{prop.bathrooms} Baños</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-zinc-300">
                      <Car className="w-3.5 h-3.5 text-blue-400" />
                      <span>{prop.parkingSpots || 0} Garaje</span>
                    </div>
                  </div>

                  {/* Amenities pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {prop.amenities.slice(0, 3).map((am, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-[#161a1d] text-zinc-400 border border-[#2c3338] rounded text-[10px]"
                      >
                        {am}
                      </span>
                    ))}
                    {prop.amenities.length > 3 && (
                      <span className="px-1.5 py-0.5 text-zinc-500 text-[10px]">
                        +{prop.amenities.length - 3} más
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="p-4 pt-0 border-t border-[#2c3338] mt-2 flex items-center gap-2">
                <button
                  onClick={() =>
                    alert(`Contactando agente inmobiliario para el inmueble: "${prop.title}" (${prop.address})`)
                  }
                  className="w-full py-2 bg-[#2c3338] hover:bg-blue-600 text-zinc-200 hover:text-white rounded-md text-xs font-semibold transition flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Gestionar Ficha & Leads</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: Create Property */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-400" />
                <span>Registrar Nueva Propiedad en Fenix Inmobiliaria</span>
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProperty} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Título del Inmueble</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. Villa de Lujo con Vistas al Mar y Piscina Infinity"
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Operación</label>
                  <select
                    value={newOperation}
                    onChange={(e) => setNewOperation(e.target.value as 'sale' | 'rent')}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="sale">Venta</option>
                    <option value="rent">Alquiler</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Tipo de Inmueble</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as PropertyItem['type'])}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="apartment">Apartamento</option>
                    <option value="penthouse">Ático</option>
                    <option value="villa">Villa / Chalet</option>
                    <option value="house">Casa</option>
                    <option value="commercial">Local Comercial</option>
                    <option value="land">Terreno / Parcela</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">
                    Precio {newOperation === 'rent' ? 'Mensual (€)' : 'Venta (€)'}
                  </label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Superficie (m²)</label>
                  <input
                    type="number"
                    value={newArea}
                    onChange={(e) => setNewArea(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Dormitorios</label>
                  <input
                    type="number"
                    value={newBeds}
                    onChange={(e) => setNewBeds(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Baños</label>
                  <input
                    type="number"
                    value={newBaths}
                    onChange={(e) => setNewBaths(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Plazas Garaje</label>
                  <input
                    type="number"
                    value={newParking}
                    onChange={(e) => setNewParking(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Ubicación / Zona</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Ej. Madrid / Salamanca"
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Dirección Exacta</label>
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Ej. Calle Serrano 45"
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">URL Foto Principal</label>
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Comodidades (Separadas por comas)</label>
                <input
                  type="text"
                  value={newAmenities}
                  onChange={(e) => setNewAmenities(e.target.value)}
                  placeholder="Terraza, Piscina, Ascensor, Domótica, Vistas al mar"
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-zinc-300">Descripción Comercial</label>
                  <button
                    type="button"
                    onClick={handleGenerateAiDescription}
                    disabled={isGeneratingAi}
                    className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    {isGeneratingAi ? 'Redactando con IA...' : 'Redactar con IA'}
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Descripción atractiva del inmueble, calidades y entorno..."
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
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
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded font-bold shadow"
                >
                  Guardar Propiedad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
