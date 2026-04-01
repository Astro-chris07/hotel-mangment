const { orders, tables, menus, users } = require('../data/mockDB');

const createOrder = async (req, res) => {
  const { tableId, items } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ message: 'No items provided' });

  try {
    let totalAmount = 0;
    const orderItems = [];

    for (let item of items) {
      const menu = menus.find(m => m._id === item.menuItem);
      if (!menu) return res.status(404).json({ message: `Menu item ${item.menuItem} not found` });

      const itemTotal = menu.price * item.quantity;
      totalAmount += itemTotal;
      orderItems.push({
        menuItem: menu._id,
        quantity: item.quantity,
        price: menu.price
      });
    }

    const newOrder = {
      _id: 'o' + Date.now(),
      table: tableId,
      waiter: req.user.id,
      items: orderItems,
      totalAmount,
      status: 'pending',
      createdAt: new Date()
    };
    orders.push(newOrder);

    // Update table status to occupied
    const tIndex = tables.findIndex(t => t._id === tableId);
    if (tIndex !== -1) tables[tIndex].status = 'occupied';

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  // Populate
  const populatedOrders = orders.map(o => {
    return {
      ...o,
      table: tables.find(t => t._id === o.table) || {},
      waiter: users.find(u => u._id === o.waiter) || {},
      items: o.items.map(i => ({ ...i, menuItem: menus.find(m => m._id === i.menuItem) || {} }))
    };
  }).sort((a, b) => b.createdAt - a.createdAt);
  
  res.json(populatedOrders);
};

const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const orderIndex = orders.findIndex(o => o._id === req.params.id);
  if (orderIndex === -1) return res.status(404).json({ message: 'Order not found' });

  orders[orderIndex].status = status;

  if (status === 'completed') {
    const tIndex = tables.findIndex(t => t._id === orders[orderIndex].table);
    if (tIndex !== -1) tables[tIndex].status = 'free';
  }

  res.json(orders[orderIndex]);
};

const getOrdersByTable = async (req, res) => {
  const filtered = orders.filter(o => o.table === req.params.tableId && o.status !== 'completed');
  const populated = filtered.map(o => ({
    ...o,
    items: o.items.map(i => ({ ...i, menuItem: menus.find(m => m._id === i.menuItem) || {} }))
  }));
  res.json(populated);
};

module.exports = { createOrder, getOrders, updateOrderStatus, getOrdersByTable };
