import { NextRequest, NextResponse } from 'next/server';
import { validateTenantRequest } from '@/lib/tenant-middleware';
import { db } from '@/lib/db';

/**
 * GET /app/api/padmin/orders
 * Gestiona las ventas. Lista los pedidos filtrados estrictamente por el storeId de la cabecera x-store-id.
 */
export async function GET(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId } = validation.context!;

  // Strict multi-tenant query: WHERE storeId = :storeId ORDER BY createdAt DESC
  const orders = db.getOrdersByStore(storeId);

  const totalRevenue = orders.reduce((acc, o) => (o.status !== 'cancelled' ? acc + o.totalAmount : acc), 0);
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;

  return NextResponse.json({
    success: true,
    storeId,
    total: orders.length,
    metrics: {
      totalRevenue,
      completedOrders,
      pendingOrders,
    },
    data: orders,
  });
}

/**
 * POST /app/api/padmin/orders
 * Crea un pedido manual dentro del panel de administración del cliente.
 */
export async function POST(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { storeId, store } = validation.context!;

  try {
    const body = await req.json();
    const { customerName, customerEmail, customerPhone, shippingAddress, items, notes, paymentMethod, status } = body;

    if (!customerName || !customerEmail || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Datos de cliente y artículos son obligatorios.' },
        { status: 400 }
      );
    }

    const subtotal = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
    const taxAmount = (subtotal * store.taxRatePercent) / 100;
    const shippingAmount = subtotal >= store.freeShippingMin ? 0 : store.shippingCost;
    const totalAmount = subtotal + taxAmount + shippingAmount;

    const newOrder = db.createOrder(storeId, {
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      shippingAddress: shippingAddress || 'Retiro en tienda / Dirección estándar',
      subtotal,
      taxAmount,
      shippingAmount,
      totalAmount,
      currency: store.currency,
      status: status || 'pending',
      paymentStatus: 'paid',
      paymentMethod: paymentMethod || 'manual_admin',
      notes: notes || '',
      items: items.map((i: any, index: number) => ({
        id: `item_${Date.now()}_${index}`,
        orderId: '',
        productId: i.productId,
        productName: i.productName || 'Producto',
        price: parseFloat(i.price) || 0,
        quantity: parseInt(i.quantity, 10) || 1,
        subtotal: (parseFloat(i.price) || 0) * (parseInt(i.quantity, 10) || 1),
        imageUrl: i.imageUrl,
      })),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Pedido registrado exitosamente.',
        storeId,
        data: newOrder,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
