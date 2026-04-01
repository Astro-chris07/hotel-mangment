const users = [
  { _id: 'u1', name: 'System Admin', username: 'admin', password: 'admin123', role: 'Admin' },
  { _id: 'u2', name: 'John Waiter', username: 'waiter', password: 'waiter123', role: 'Waiter' }
];

const tables = [
  { _id: 't1', number: 1, status: 'free' },
  { _id: 't2', number: 2, status: 'free' },
  { _id: 't3', number: 3, status: 'free' },
  { _id: 't4', number: 4, status: 'free' },
  { _id: 't5', number: 5, status: 'free' },
  { _id: 't6', number: 6, status: 'free' },
];

const menus = [
  { _id: 'm1', name: 'Classic Burger', price: 12.99, category: 'Main Course' },
  { _id: 'm2', name: 'French Fries', price: 4.99, category: 'Starter' },
  { _id: 'm3', name: 'Coca Cola', price: 2.50, category: 'Beverage' },
  { _id: 'm4', name: 'Chocolate Cake', price: 6.00, category: 'Dessert' },
];

const orders = [];

module.exports = { users, tables, menus, orders };
