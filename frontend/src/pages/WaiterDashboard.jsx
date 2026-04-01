import React, { useState, useEffect } from 'react';
import api from '../api';
import { ShoppingCart, Plus, Minus, Send, RefreshCcw } from 'lucide-react';

export default function WaiterDashboard() {
  const [tables, setTables] = useState([]);
  const [menus, setMenus] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    const tRes = await api.get('/tables');
    const mRes = await api.get('/menus');
    setTables(tRes.data);
    setMenus(mRes.data);
  };

  useEffect(() => { fetchData() }, []);

  const addToCart = (item) => {
    const existing = cart.find(c => c._id === item._id);
    if (existing) {
      setCart(cart.map(c => c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const decreaseQuantity = (id) => {
    const existing = cart.find(c => c._id === id);
    if (existing.quantity === 1) {
      setCart(cart.filter(c => c._id !== id));
    } else {
      setCart(cart.map(c => c._id === id ? { ...c, quantity: c.quantity - 1 } : c));
    }
  };

  const placeOrder = async () => {
    if (!selectedTable || cart.length === 0) return;
    setSubmitting(true);
    try {
      const orderData = {
        tableId: selectedTable._id,
        items: cart.map(c => ({ menuItem: c._id, quantity: c.quantity }))
      };
      await api.post('/orders', orderData);
      setCart([]);
      setSelectedTable(null);
      fetchData(); // Refresh table statuses
      alert('Order placed successfully!');
    } catch (e) {
      alert('Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  const cartTotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto h-[85vh]">
      {/* Left Column: Tables Grid */}
      <div className={`flex-1 flex flex-col ${selectedTable && 'hidden lg:flex'}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Select a Table</h2>
          <button onClick={fetchData} className="text-gray-500 hover:text-accent p-2"><RefreshCcw size={18}/></button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 overflow-y-auto pr-2 pb-4">
          {tables.map(t => (
            <button 
              key={t._id} 
              onClick={() => setSelectedTable(t)}
              className={`aspect-square flex flex-col items-center justify-center rounded-2xl shadow-sm border transition transform hover:-translate-y-1 ${selectedTable?._id === t._id ? 'ring-4 ring-accent' : ''} ${t.status === 'free' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}
            >
              <div className="text-3xl font-black opacity-80 mb-1">{t.number}</div>
              <div className={`text-xs ${t.status === 'free' ? 'text-green-600' : 'text-red-600'}`}>{t.status.toUpperCase()}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Order Entry */}
      {selectedTable && (
        <div className="flex-[1.5] flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-primary text-white p-4 flex justify-between items-center">
            <h3 className="font-bold text-lg">Ordering for Table {selectedTable.number}</h3>
            <button onClick={() => setSelectedTable(null)} className="lg:hidden text-sm opacity-80">Back</button>
          </div>
          
          <div className="flex flex-1 overflow-hidden">
            {/* Menu items list */}
            <div className="flex-1 overflow-y-auto p-4 border-r">
              <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Menu</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {menus.map(m => (
                  <button key={m._id} onClick={() => addToCart(m)} className="text-left p-3 border rounded-xl hover:bg-gray-50 flex justify-between items-start transition">
                    <div>
                      <div className="font-medium text-gray-800 line-clamp-1">{m.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{m.category}</div>
                    </div>
                    <div className="font-semibold text-accent">${m.price}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cart overview */}
            <div className="w-80 flex flex-col bg-gray-50">
              <div className="p-4 border-b bg-gray-100 flex items-center gap-2 text-gray-700 font-semibold">
                <ShoppingCart size={18} /> Current Order
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 && <div className="text-gray-400 text-center text-sm mt-10">Cart is empty.</div>}
                {cart.map(c => (
                  <div key={c._id} className="bg-white p-3 rounded-lg shadow-sm border text-sm flex justify-between items-center">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800 truncate pr-2">{c.name}</div>
                      <div className="text-gray-500 text-xs">${c.price * c.quantity}</div>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                      <button onClick={() => decreaseQuantity(c._id)} className="p-1 hover:bg-white rounded"><Minus size={14}/></button>
                      <span className="w-4 text-center font-medium">{c.quantity}</span>
                      <button onClick={() => addToCart(c)} className="p-1 hover:bg-white rounded"><Plus size={14}/></button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-white border-t">
                <div className="flex justify-between font-bold text-lg text-primary mb-4">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={placeOrder} 
                  disabled={cart.length === 0 || submitting}
                  className="w-full bg-accent text-white py-3 rounded-xl font-medium flex justify-center items-center gap-2 transition hover:bg-blue-600 disabled:opacity-50"
                >
                  <Send size={18} /> {submitting ? 'Sending...' : 'Send Order to Kitchen'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
