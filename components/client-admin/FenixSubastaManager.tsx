'use client';

import React, { useState, useEffect } from 'react';
import { Store, AuctionItem } from '@/lib/types';
import { db } from '@/lib/db';
import {
  Gavel,
  Plus,
  Clock,
  TrendingUp,
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  History,
  Tag,
  DollarSign,
  Calendar,
  X,
  Flame,
  ArrowUpRight,
} from 'lucide-react';

interface FenixSubastaManagerProps {
  currentStore: Store;
}

export const FenixSubastaManager: React.FC<FenixSubastaManagerProps> = ({ currentStore }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'upcoming' | 'ended'>('all');
  const [selectedAuction, setSelectedAuction] = useState<AuctionItem | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState<AuctionItem | null>(null);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [bidderName, setBidderName] = useState('Coleccionista Premium');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Auction Form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Coleccionismo');
  const [newStartingPrice, setNewStartingPrice] = useState(150);
  const [newReservePrice, setNewReservePrice] = useState(250);
  const [newMinIncrement, setNewMinIncrement] = useState(20);
  const [newDaysDuration, setNewDaysDuration] = useState(5);
  const [newImageUrl, setNewImageUrl] = useState('https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const auctions = React.useMemo(() => {
    return db.getAuctionsByStore(currentStore.id);
  }, [currentStore.id, refreshKey]);

  const refreshAuctions = () => setRefreshKey((k) => k + 1);

  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showBidModal) return;

    const res = db.placeBid(currentStore.id, showBidModal.id, bidderName, bidAmount);
    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      setShowBidModal(null);
      refreshAuctions();
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  const handleCreateAuction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setMessage({ type: 'error', text: 'El título del lote de subasta es obligatorio.' });
      return;
    }

    const endsAt = new Date(Date.now() + newDaysDuration * 86400000).toISOString();

    db.createAuction(currentStore.id, {
      title: newTitle,
      description: newDesc || 'Lote exclusivo verificado por perito.',
      startingPrice: Number(newStartingPrice),
      reservePrice: newReservePrice ? Number(newReservePrice) : undefined,
      minIncrement: Number(newMinIncrement),
      category: newCategory,
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1580481077197-22f3aa6e93ca?auto=format&fit=crop&w=800&q=80',
      status: 'active',
      endsAt,
    });

    setMessage({ type: 'success', text: `¡Lote "${newTitle}" publicado en FENIX SUBASTA exitosamente!` });
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
    refreshAuctions();
  };

  const handleGenerateAiDescription = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setNewDesc(
        `Lote exclusivo de coleccionismo y alta gama perteneciente al catálogo de ${currentStore.name}. Presenta certificación de autenticidad, estado de conservación excelente (Grado A+), número de serie verificado y estuche de preservación original. Ideal para inversores y amantes de piezas singulares.`
      );
      if (!newTitle) {
        setNewTitle(`Pieza de Colección Exclusiva ${currentStore.name} Serie Limitada`);
      }
      setIsGeneratingAi(false);
    }, 600);
  };

  const filteredAuctions = auctions.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalVolumenPujas = auctions.reduce((acc, a) => acc + a.currentBid, 0);
  const totalPujas = auctions.reduce((acc, a) => acc + a.totalBids, 0);
  const activasCount = auctions.filter((a) => a.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <Gavel className="w-64 h-64 text-white" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold tracking-wider uppercase border border-amber-500/30 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" />
                Módulo Fenix Subastas FX
              </span>
              <span className="text-zinc-400 text-xs font-mono">Tenant: {currentStore.name}</span>
            </div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2.5">
              <Gavel className="w-7 h-7 text-amber-400" />
              FENIX SUBASTA & PUJAS EN VIVO
            </h1>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Gestor integral de subastas por tiempo limitado, control de pujas concurrentes, precio de reserva y martillo de cierre con adjudicación automatizada.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowCreateModal(true);
                setMessage(null);
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs rounded-lg shadow-lg shadow-amber-900/20 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Nuevo Lote</span>
            </button>
          </div>
        </div>

        {/* Quick KPI stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#2c3338]">
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Subastas Activas</p>
            <p className="text-2xl font-black text-white mt-1">{activasCount}</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Volumen Actual</p>
            <p className="text-2xl font-black text-amber-400 mt-1">
              {totalVolumenPujas.toLocaleString('es-ES', { minimumFractionDigits: 2 })} {currentStore.currencySymbol}
            </p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Pujas Totales</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">{totalPujas}</p>
          </div>
          <div className="bg-[#161a1d] p-3.5 rounded-lg border border-[#2c3338]">
            <p className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider">Incremento Mínimo</p>
            <p className="text-2xl font-black text-blue-400 mt-1">Desde 15 €</p>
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
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#1d2327] p-3 rounded-lg border border-[#2c3338]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por lote, categoría..."
            className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          {(['all', 'active', 'upcoming', 'ended'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs rounded font-medium transition capitalize ${
                statusFilter === st
                  ? 'bg-amber-600 text-white'
                  : 'bg-[#161a1d] text-zinc-400 hover:text-white hover:bg-[#2c3338]'
              }`}
            >
              {st === 'all' ? 'Todas' : st === 'active' ? 'Activas' : st === 'upcoming' ? 'Próximas' : 'Finalizadas'}
            </button>
          ))}
        </div>
      </div>

      {/* Auction Lots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAuctions.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-[#1d2327] rounded-xl border border-dashed border-[#2c3338] text-zinc-400">
            <Gavel className="w-12 h-12 mx-auto text-zinc-600 mb-3" />
            <p className="font-semibold text-white">No hay lotes de subasta en este criterio</p>
            <p className="text-xs mt-1">Crea tu primer lote con cuenta regresiva haciendo clic en &quot;Crear Nuevo Lote&quot;.</p>
          </div>
        ) : (
          filteredAuctions.map((item) => {
            const minNextBid = item.currentBid + item.minIncrement;
            return (
              <div
                key={item.id}
                className="bg-[#1d2327] border border-[#2c3338] hover:border-amber-500/50 rounded-xl overflow-hidden shadow-lg transition flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Status Badge */}
                  <div className="relative h-48 w-full bg-[#161a1d] overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur text-amber-300 text-[10px] font-bold tracking-wide uppercase border border-amber-500/40">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute top-2 right-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'active'
                            ? 'bg-emerald-600 text-white animate-pulse'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {item.status === 'active' ? '● En Vivo' : item.status}
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 bg-black/80 backdrop-blur rounded flex items-center justify-between text-[11px] text-white">
                      <span className="flex items-center gap-1 text-amber-300 font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        Cierre: {new Date(item.endsAt).toLocaleDateString()}
                      </span>
                      <span className="text-zinc-300 font-mono">{item.totalBids} pujas</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-amber-300 transition">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Price and Bidding Stats */}
                    <div className="bg-[#161a1d] p-3 rounded-lg border border-[#2c3338] flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-zinc-400">Puja Actual</p>
                        <p className="text-xl font-black text-amber-400">
                          {item.currentBid.toFixed(2)} {currentStore.currencySymbol}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase font-bold text-zinc-400">Salida</p>
                        <p className="text-xs text-zinc-300 font-mono">
                          {item.startingPrice.toFixed(2)} {currentStore.currencySymbol}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-4 pt-0 border-t border-[#2c3338] mt-2 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setShowBidModal(item);
                      setBidAmount(minNextBid);
                      setMessage(null);
                    }}
                    className="flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-md text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                  >
                    <Gavel className="w-3.5 h-3.5" />
                    <span>Pujar ({minNextBid.toFixed(0)}€)</span>
                  </button>

                  <button
                    onClick={() => setSelectedAuction(item)}
                    className="p-2 bg-[#2c3338] hover:bg-[#3c434a] text-zinc-300 hover:text-white rounded-md transition"
                    title="Ver Historial de Pujas"
                  >
                    <History className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Place Bid */}
      {showBidModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Gavel className="w-5 h-5 text-amber-400" />
                <span>Simular Puja en Vivo</span>
              </h3>
              <button onClick={() => setShowBidModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#161a1d] p-3 rounded-lg border border-[#2c3338] text-xs space-y-1">
              <p className="font-bold text-white">{showBidModal.title}</p>
              <p className="text-zinc-400">
                Puja actual:{' '}
                <span className="text-amber-400 font-bold">
                  {showBidModal.currentBid.toFixed(2)} {currentStore.currencySymbol}
                </span>{' '}
                (Mínimo siguiente: {(showBidModal.currentBid + showBidModal.minIncrement).toFixed(2)}€)
              </p>
            </div>

            <form onSubmit={handlePlaceBid} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Nombre del Postor</label>
                <input
                  type="text"
                  value={bidderName}
                  onChange={(e) => setBidderName(e.target.value)}
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Importe de la Puja (€)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="5"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(Number(e.target.value))}
                    min={showBidModal.currentBid + showBidModal.minIncrement}
                    className="flex-1 bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-sm font-bold text-amber-400 focus:outline-none focus:border-amber-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setBidAmount((prev) => prev + 50)}
                    className="px-3 py-2 bg-[#2c3338] hover:bg-[#3c434a] text-xs text-white rounded font-medium"
                  >
                    +50 €
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setShowBidModal(null)}
                  className="px-4 py-2 bg-[#2c3338] hover:bg-[#3c434a] text-xs text-zinc-300 rounded font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-xs text-white rounded font-bold shadow"
                >
                  Confirmar Puja Oficial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: View Bid History */}
      {selectedAuction && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
              <div>
                <h3 className="font-bold text-white text-base">Historial de Pujas</h3>
                <p className="text-zinc-400 text-xs truncate max-w-sm">{selectedAuction.title}</p>
              </div>
              <button onClick={() => setSelectedAuction(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {selectedAuction.bidsHistory.length === 0 ? (
                <p className="text-xs text-zinc-400 text-center py-6">Aún no hay pujas registradas en este lote.</p>
              ) : (
                selectedAuction.bidsHistory.map((b, idx) => (
                  <div
                    key={b.id || idx}
                    className="p-3 bg-[#161a1d] border border-[#2c3338] rounded-lg flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-white">{b.bidderName}</span>
                      <p className="text-[10px] text-zinc-500">{new Date(b.timestamp).toLocaleString()}</p>
                    </div>
                    <span className="font-mono font-bold text-amber-400 text-sm">
                      {b.amount.toFixed(2)} {currentStore.currencySymbol}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-[#2c3338] text-right">
              <button
                onClick={() => setSelectedAuction(null)}
                className="px-4 py-2 bg-[#2c3338] text-xs text-white rounded font-medium"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create Auction */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1d2327] border border-[#2c3338] rounded-xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <span>Publicar Nuevo Lote en Fenix Subasta</span>
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAuction} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Título del Lote de Subasta</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. Reloj Omega Speedmaster Professional 1974"
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Categoría</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Coleccionismo">Coleccionismo</option>
                    <option value="Muebles & Arte">Muebles & Arte</option>
                    <option value="Joyería & Relojes">Joyería & Relojes</option>
                    <option value="Vehículos Clásicos">Vehículos Clásicos</option>
                    <option value="Tecnología Retro">Tecnología Retro</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Duración (Días)</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={newDaysDuration}
                    onChange={(e) => setNewDaysDuration(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Precio Salida (€)</label>
                  <input
                    type="number"
                    value={newStartingPrice}
                    onChange={(e) => setNewStartingPrice(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Precio Reserva (€)</label>
                  <input
                    type="number"
                    value={newReservePrice}
                    onChange={(e) => setNewReservePrice(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300 mb-1">Incremento Mín. (€)</label>
                  <input
                    type="number"
                    value={newMinIncrement}
                    onChange={(e) => setNewMinIncrement(Number(e.target.value))}
                    className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">URL Imagen del Lote</label>
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-zinc-300">Descripción Pericial & Detalles</label>
                  <button
                    type="button"
                    onClick={handleGenerateAiDescription}
                    disabled={isGeneratingAi}
                    className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    {isGeneratingAi ? 'Generando con IA...' : 'Generar con IA'}
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Detalles del lote, procedencia, estado y autenticidad..."
                  className="w-full bg-[#161a1d] border border-[#2c3338] rounded-md px-3 py-2 text-white focus:outline-none focus:border-amber-500"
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
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded font-bold shadow"
                >
                  Publicar Lote Oficial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
