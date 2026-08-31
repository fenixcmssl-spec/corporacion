import React, { useState } from 'react';
import { Store, Order } from '@/lib/types';
import {
  ShoppingBag,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  Download,
  X
} from 'lucide-react';

interface OrderManagerProps {
  store: Store;
  orders: Order[];
  onRefresh: () => void;
}

export const OrderManager: React.FC<OrderManagerProps> = ({ store, orders, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = orders.reduce((acc, o) => (o.status !== 'cancelled' ? acc + o.totalAmount : acc), 0);
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;

  const handleUpdateStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      setIsUpdatingStatus(true);
      const res = await fetch(`/api/padmin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Mandatory tenant header
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al actualizar pedido.');
      }

      const updated = await res.json();
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(updated.data);
      }

      onRefresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[11px] font-semibold">
            <CheckCircle2 className="w-3 h-3" /> Completado
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-950 text-blue-300 border border-blue-800 px-2 py-0.5 rounded text-[11px] font-semibold">
            <Truck className="w-3 h-3" /> En Proceso
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded text-[11px] font-semibold">
            <Clock className="w-3 h-3" /> Pendiente
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 bg-red-950 text-red-300 border border-red-800 px-2 py-0.5 rounded text-[11px] font-semibold">
            <XCircle className="w-3 h-3" /> Cancelado
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Ingresos Totales Ventas</p>
          <p className="text-2xl font-bold text-white tracking-tight mt-2 font-mono">
            {store.currencySymbol}{totalRevenue.toFixed(2)}
          </p>
          <p className="text-[11px] text-zinc-500 mt-1">Aislado para {store.name}</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Pedidos En Proceso</p>
          <p className="text-2xl font-bold text-amber-400 tracking-tight mt-2 font-mono">{pendingOrders}</p>
          <p className="text-[11px] text-zinc-500 mt-1">Requieren preparación y envío</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Pedidos Entregados</p>
          <p className="text-2xl font-bold text-emerald-400 tracking-tight mt-2 font-mono">{completedOrders}</p>
          <p className="text-[11px] text-zinc-500 mt-1">Ventas finalizadas con éxito</p>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-wrap items-center gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar por Nº Pedido, Cliente, Email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="all">Todos los Estados</option>
          <option value="pending">Pendientes</option>
          <option value="processing">En Proceso</option>
          <option value="completed">Completados</option>
          <option value="cancelled">Cancelados</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/80 text-zinc-400 uppercase text-[11px] font-semibold border-b border-zinc-800">
              <tr>
                <th className="px-5 py-3">Nº Pedido</th>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Artículos</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Estado</th>
                <th className="px-5 py-3 text-right">Detalles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-zinc-500 text-xs">
                    No hay pedidos registrados en este período.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-zinc-800/40 transition">
                    <td className="px-5 py-3.5 font-mono font-bold text-white text-xs">
                      {ord.orderNumber}
                    </td>

                    <td className="px-5 py-3.5 text-zinc-400 text-[11px]">
                      {new Date(ord.createdAt).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>

                    <td className="px-5 py-3.5">
                      <div>
                        <p className="font-semibold text-white">{ord.customerName}</p>
                        <p className="text-zinc-500 text-[11px]">{ord.customerEmail}</p>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="text-zinc-300">
                        {ord.items.reduce((acc, i) => acc + i.quantity, 0)} u. ({ord.items.length} prod)
                      </span>
                    </td>

                    <td className="px-5 py-3.5 font-mono font-bold text-white">
                      {store.currencySymbol}{ord.totalAmount.toFixed(2)}
                    </td>

                    <td className="px-5 py-3.5">{getStatusBadge(ord.status)}</td>

                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="inline-flex items-center gap-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold transition border border-zinc-700"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver Pedido
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-blue-400" />
                <div>
                  <h3 className="text-base font-bold text-white">
                    Pedido #{selectedOrder.orderNumber}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Tenant ID: <code className="text-amber-400 font-mono">{selectedOrder.storeId}</code>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* Status Update Quick Selector */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-zinc-400">Estado Actual de Entrega</p>
                  <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400">Cambiar estado:</span>
                  <select
                    value={selectedOrder.status}
                    disabled={isUpdatingStatus}
                    onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value as any)}
                    className="bg-zinc-900 border border-zinc-700 text-zinc-100 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  >
                    <option value="pending">Pendiente</option>
                    <option value="processing">En Proceso</option>
                    <option value="completed">Completado</option>
                    <option value="cancelled">Cancelado</option>
                  </select>
                </div>
              </div>

              {/* Customer Info Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80 space-y-2">
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Datos del Cliente</p>
                  <p className="text-sm font-semibold text-zinc-200">{selectedOrder.customerName}</p>
                  <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-zinc-500" />
                    {selectedOrder.customerEmail}
                  </p>
                  {selectedOrder.customerPhone && (
                    <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      {selectedOrder.customerPhone}
                    </p>
                  )}
                </div>

                <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80 space-y-2">
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Dirección de Envío</p>
                  <p className="text-xs text-zinc-300 flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                    {selectedOrder.shippingAddress}
                  </p>
                  <div className="pt-1">
                    <span className="text-[11px] bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded font-mono">
                      Método: {selectedOrder.paymentMethod}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items Table */}
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-2">Artículos del Pedido</p>
                <div className="bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-900 text-zinc-400 text-[10px] uppercase font-semibold border-b border-zinc-800">
                      <tr>
                        <th className="px-4 py-2">Artículo</th>
                        <th className="px-4 py-2">Cant.</th>
                        <th className="px-4 py-2">Precio Unit.</th>
                        <th className="px-4 py-2 text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60">
                      {selectedOrder.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-medium text-zinc-200">
                            {item.productName}
                          </td>
                          <td className="px-4 py-2.5 text-zinc-400">x{item.quantity}</td>
                          <td className="px-4 py-2.5 text-zinc-400 font-mono">
                            {store.currencySymbol}{item.price.toFixed(2)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono font-bold text-white">
                            {store.currencySymbol}{item.subtotal.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totals Breakdown */}
              <div className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-800/80 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal:</span>
                  <span className="font-mono">{store.currencySymbol}{selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Impuestos ({store.taxRatePercent}%):</span>
                  <span className="font-mono">{store.currencySymbol}{selectedOrder.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Gastos de Envío:</span>
                  <span className="font-mono">
                    {selectedOrder.shippingAmount === 0 ? 'GRATIS' : `${store.currencySymbol}${selectedOrder.shippingAmount.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-zinc-800">
                  <span>Total Pedido:</span>
                  <span className="font-mono text-emerald-400">{store.currencySymbol}{selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
