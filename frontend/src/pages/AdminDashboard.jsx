import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Edit2, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('orders');
  
  return (
    <div className="max-w-6xl mx-auto mt-6">
      <div className="flex space-x-4 mb-6 border-b pb-2">
        {['orders', 'tables', 'menu'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`capitalize px-4 py-2 font-medium transition ${activeTab === tab ? 'text-accent border-b-2 border-accent' : 'text-gray-500 hover:text-primary'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {activeTab === 'orders' && <OrdersTab />}
      {activeTab === 'tables' && <TablesTab />}
      {activeTab === 'menu' && <MenuTab />}
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  
  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
      {orders.length === 0 ? <p className="text-gray-500">No orders yet.</p> : orders.map(o => (
        <div key={o._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-bold text-lg bg-gray-100 px-3 py-1 rounded-md">Table {o.table?.number}</span>
              <span className={`px-2 py-1 text-xs rounded-full ${o.status === 'completed' ? 'bg-green-100 text-green-700' : o.status === 'preparing' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {o.status.toUpperCase()}
              </span>
              <span className="text-sm text-gray-500">Waiter: {o.waiter?.name}</span>
            </div>
            <ul className="text-sm text-gray-600 mb-2">
              {o.items.map((it, idx) => (
                <li key={idx}>- {it.quantity}x {it.menuItem?.name} (${it.price})</li>
              ))}
            </ul>
            <div className="font-semibold">Total: ${o.totalAmount.toFixed(2)}</div>
          </div>
          <div className="flex flex-col gap-2">
            {o.status === 'pending' && <button onClick={() => updateStatus(o._id, 'preparing')} className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600">Mark Preparing</button>}
            {o.status === 'preparing' && <button onClick={() => updateStatus(o._id, 'served')} className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600">Mark Served</button>}
            {o.status === 'served' && <button onClick={() => updateStatus(o._id, 'completed')} className="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600"><CheckCircle size={16} className="inline mr-1"/>Complete</button>}
          </div>
        </div>
      ))}
    </div>
  );
}

function TablesTab() {
  const [tables, setTables] = useState([]);
  const [newTableNum, setNewTableNum] = useState('');

  const fetchTables = async () => {
    try {
      const res = await api.get('/tables');
      setTables(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchTables(); }, []);

  const addTable = async () => {
    if (!newTableNum) return;
    try {
      await api.post('/tables', { number: newTableNum });
      setNewTableNum('');
      fetchTables();
    } catch (e) { alert(e.response?.data?.message || 'Error'); }
  };

  const deleteTable = async (id) => {
    try {
      await api.delete(`/tables/${id}`);
      fetchTables();
    } catch (e) { alert('Error deleting'); }
  }

  return (
    <div>
      <div className="mb-6 flex gap-2 w-full max-w-sm">
        <input type="number" placeholder="Table Number" value={newTableNum} onChange={e => setNewTableNum(e.target.value)} className="border p-2 rounded w-full focus:ring-2 outline-none"/>
        <button onClick={addTable} className="bg-primary text-white p-2 rounded hover:bg-secondary"><Plus size={20}/></button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {tables.map(t => (
          <div key={t._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <div className="font-bold text-lg text-primary">Table {t.number}</div>
              <div className={`text-xs mt-1 ${t.status==='free'?'text-green-500':'text-red-500'}`}>{t.status.toUpperCase()}</div>
            </div>
            <button onClick={() => deleteTable(t._id)} className="text-red-400 hover:text-red-600"><Trash2 size={18}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuTab() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: '' });

  const fetchMenu = async () => {
    try {
      const res = await api.get('/menus');
      setMenu(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchMenu(); }, []);

  const addMenu = async (e) => {
    e.preventDefault();
    try {
      await api.post('/menus', form);
      setForm({ name: '', price: '', category: '' });
      fetchMenu();
    } catch (e) { alert('Error adding menu'); }
  }

  const deleteMenu = async (id) => {
    try {
      await api.delete(`/menus/${id}`);
      fetchMenu();
    } catch (e) { alert('Error'); }
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/3">
        <form onSubmit={addMenu} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
          <h3 className="font-bold text-lg mb-2">Add Item</h3>
          <input required type="text" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="border p-2 rounded"/>
          <input required type="number" placeholder="Price ($)" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} className="border p-2 rounded"/>
          <select required value={form.category} onChange={e=>setForm({...form, category: e.target.value})} className="border p-2 rounded bg-white">
            <option value="" disabled>Select Category</option>
            <option value="Starter">Starter</option>
            <option value="Main Course">Main Course</option>
            <option value="Dessert">Dessert</option>
            <option value="Beverage">Beverage</option>
          </select>
          <button type="submit" className="bg-accent text-white py-2 rounded mt-2 hover:bg-blue-600">Add to Menu</button>
        </form>
      </div>
      <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {menu.map(m => (
          <div key={m._id} className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center">
            <div>
              <h4 className="font-bold text-gray-800">{m.name}</h4>
              <div className="text-sm text-gray-500">{m.category}</div>
              <div className="text-accent font-semibold mt-1">${m.price}</div>
            </div>
            <button onClick={() => deleteMenu(m._id)} className="text-gray-400 hover:text-red-500"><Trash2 size={18}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}
