const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const User = require('../models/User');

// Create a new order
const createOrder = async (req, res) => {
  const {
    items, // array of { product_id, quantity }
    subtotal,
    shipping_cost,
    total_amount,
    payment_method,
    recipient_name,
    recipient_phone,
    province,
    city,
    address,
    postal_code
  } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Keranjang belanja kosong.' });
  }

  try {
    // Generate order number: AKR-YYYYMMDD-RAND
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    const order_number = `AKR-${dateStr}-${rand}`;

    // Create the order header
    const order = await Order.create({
      user_id: req.user.id,
      order_number,
      subtotal,
      shipping_cost,
      total_amount,
      payment_method,
      payment_status: payment_method === 'COD' ? 'Menunggu Pembayaran' : 'Sudah Dibayar', // Simulate Midtrans VA auto success for checkout demo ease
      status: 'Menunggu',
      return_status: 'Tidak Ada',
      cancel_status: 'Tidak Ada',
      recipient_name,
      recipient_phone,
      province,
      city,
      address,
      postal_code,
      snap_token: `mock-snap-${Date.now()}`
    });

    // Loop items to create OrderItems and update product stocks
    for (const item of items) {
      const product = await Product.findByPk(item.product_id);
      if (!product) {
        throw new Error(`Produk dengan ID ${item.product_id} tidak ditemukan.`);
      }

      // Check stock
      if (product.stock < item.quantity) {
        throw new Error(`Stok produk "${product.name}" tidak mencukupi. Tersedia: ${product.stock}`);
      }

      // Deduct stock
      await product.update({ stock: product.stock - item.quantity });

      // Create order item
      await OrderItem.create({
        order_id: order.id,
        product_id: product.id,
        product_name: product.name,
        product_price: product.price,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      });
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(400).json({ message: error.message });
  }
};

// Get personal orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [{ 
        model: OrderItem,
        include: [{ model: Product, attributes: ['thumbnail', 'slug', 'color'] }]
      }],
      order: [['created_at', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders (Admin console)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { 
          model: OrderItem,
          include: [{ model: Product, attributes: ['thumbnail', 'slug', 'color'] }]
        },
        { model: User, attributes: ['full_name', 'email'] }
      ],
      order: [['created_at', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status (Admin console)
const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { 
    status, 
    payment_status, 
    return_status, 
    cancel_status, 
    cancel_reason, 
    refund_reason, 
    tracking_number 
  } = req.body;

  try {
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });

    const previousStatus = order.status;
    const previousReturnStatus = order.return_status;

    // Update order fields
    await order.update({ 
      status, 
      payment_status, 
      return_status, 
      cancel_status, 
      cancel_reason, 
      refund_reason, 
      tracking_number 
    });

    // Handle return of stocks when status changes to Dibatalkan (Cancelled)
    if (order.status === 'Dibatalkan' && previousStatus !== 'Dibatalkan') {
      const items = await OrderItem.findAll({ where: { order_id: order.id } });
      for (const item of items) {
        const product = await Product.findByPk(item.product_id);
        if (product) {
          await product.update({ stock: product.stock + item.quantity });
        }
      }
    }

    // Handle return of stocks when return_status changes to Barang Dikembalikan (Returned)
    if (order.return_status === 'Barang Dikembalikan' && previousReturnStatus !== 'Barang Dikembalikan') {
      const items = await OrderItem.findAll({ where: { order_id: order.id } });
      for (const item of items) {
        const product = await Product.findByPk(item.product_id);
        if (product) {
          await product.update({ stock: product.stock + item.quantity });
        }
      }
    }

    res.json(order);
  } catch (error) {
    console.error('Update order error:', error);
    res.status(400).json({ message: error.message });
  }
};

// Request cancel order (User)
const requestCancelOrder = async (req, res) => {
  const { id } = req.params;
  const { cancel_reason } = req.body;
  try {
    const order = await Order.findOne({ where: { id, user_id: req.user.id } });
    if (!order) return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });

    // Can cancel if status is Menunggu (Pending) or Diproses (Processing)
    const allowedStatuses = ['Menunggu', 'Diproses'];
    if (!allowedStatuses.includes(order.status)) {
      return res.status(400).json({ message: `Tidak dapat membatalkan pesanan dengan status: ${order.status}` });
    }

    await order.update({ 
      cancel_status: 'Mengajukan Pembatalan',
      cancel_reason: cancel_reason || 'Dibatalkan oleh pelanggan'
    });
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Request refund order (User)
const requestRefundOrder = async (req, res) => {
  const { id } = req.params;
  const { refund_reason } = req.body;
  try {
    const order = await Order.findOne({ where: { id, user_id: req.user.id } });
    if (!order) return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });

    // Can request return/refund if status is Dikirim (Shipped) or Diterima (Delivered)
    const allowedStatuses = ['Dikirim', 'Diterima'];
    if (!allowedStatuses.includes(order.status)) {
      return res.status(400).json({ message: `Tidak dapat mengajukan retur/refund untuk pesanan dengan status: ${order.status}` });
    }

    await order.update({ 
      return_status: 'Mengajukan Retur',
      refund_reason: refund_reason || 'Mengajukan retur/refund'
    });
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Confirm order received (User) - Disabled since only admin can change status to Diterima
const confirmOrderReceived = async (req, res) => {
  return res.status(403).json({ 
    message: 'Akses ditolak. Hanya admin yang dapat mengubah status pesanan menjadi Diterima.' 
  });
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  requestCancelOrder,
  requestRefundOrder,
  confirmOrderReceived
};

