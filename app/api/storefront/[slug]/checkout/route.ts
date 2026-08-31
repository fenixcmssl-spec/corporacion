import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

/**
 * POST /app/api/storefront/[slug]/checkout
 * Procesa la compra de un cliente en la tienda pública y crea el pedido vinculado obligatoriamente a la tienda (storeId).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const params = await context.params;
  const slug = params.slug;

  const store = db.getStoreBySlug(slug);
  if (!store) {
    return NextResponse.json({ error: 'Tienda no encontrada.' }, { status: 404 });
  }

  try {
    const body = await req.json();
    const { customerName, customerEmail, customerPhone, shippingAddress, items, paymentMethod, notes, couponCode } = body;

    if (!customerName || !customerEmail || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Por favor complete todos los datos del comprador y agregue artículos al carrito.' },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const orderItems = items.map((item: any) => {
      const prod = db.getProductById(store.id, item.productId);
      const price = prod ? prod.price : parseFloat(item.price) || 0;
      const quantity = Math.max(1, parseInt(item.quantity, 10) || 1);
      const itemSubtotal = price * quantity;
      subtotal += itemSubtotal;

      return {
        id: `item_${Date.now()}_${Math.random().toString().slice(-4)}`,
        orderId: '',
        productId: item.productId,
        productName: prod ? prod.name : item.productName || 'Producto',
        price,
        quantity,
        subtotal: itemSubtotal,
        imageUrl: prod ? prod.imageUrl : item.imageUrl,
      };
    });

    // Check discount coupon
    let discountAmount = 0;
    if (couponCode && couponCode.toUpperCase() === 'FENIX10') {
      discountAmount = subtotal * 0.10;
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const taxAmount = (discountedSubtotal * store.taxRatePercent) / 100;
    const shippingAmount = discountedSubtotal >= store.freeShippingMin ? 0 : store.shippingCost;
    const totalAmount = discountedSubtotal + taxAmount + shippingAmount;

    // Strict storeId tenant isolation when persisting order
    const createdOrder = db.createOrder(store.id, {
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      shippingAddress: shippingAddress || 'Dirección de envío estándar',
      subtotal: discountedSubtotal,
      taxAmount,
      shippingAmount,
      totalAmount,
      currency: store.currency,
      status: 'pending',
      paymentStatus: 'paid',
      paymentMethod: paymentMethod || 'stripe_credit_card',
      notes: notes ? `${notes} ${couponCode ? `(Cupón: ${couponCode})` : ''}` : couponCode ? `Cupón: ${couponCode}` : '',
      items: orderItems,
    });

    return NextResponse.json({
      success: true,
      message: '¡Pedido realizado con éxito!',
      orderNumber: createdOrder.orderNumber,
      orderId: createdOrder.id,
      storeId: store.id,
      totalAmount,
      currency: store.currency,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
