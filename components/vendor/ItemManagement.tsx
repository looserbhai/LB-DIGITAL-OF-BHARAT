
import React, { useState } from 'react';
import { Product } from '../../types';

interface ItemManagementProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const ItemManagement: React.FC<ItemManagementProps> = ({ products, setProducts }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    priceInclusive: 0,
    gstRate: 18,
    stock: 0,
    image: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculateGST = (inclusive: number, rate: number) => {
    const base = inclusive / (1 + (rate / 100));
    const gst = inclusive - base;
    return { base, gst };
  };

  const handleStockAdj = (id: string, delta: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
  };

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    if (!newItem.name) newErrors.name = 'Required';
    if (newItem.priceInclusive <= 0) newErrors.price = 'Invalid Price';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const { base, gst } = calculateGST(newItem.priceInclusive, newItem.gstRate);
    const product: Product = {
      id: Date.now().toString(),
      name: newItem.name,
      image: newItem.image || 'https://picsum.photos/100/100',
      priceInclusive: newItem.priceInclusive,
      basePrice: base,
      gstAmount: gst,
      gstRate: newItem.gstRate,
      stock: newItem.stock,
      lowStockThreshold: 10
    };

    setProducts(prev => [...prev, product]);
    setShowAdd(false);
    setNewItem({ name: '', priceInclusive: 0, gstRate: 18, stock: 0, image: '' });
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800">Manage Stock</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
        >
          <i className="fa-solid fa-plus"></i> Add Item
        </button>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 p-4 flex items-center justify-center">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 overflow-y-auto max-h-[90vh]">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Add New Product</h3>
                <button onClick={() => setShowAdd(false)} className="text-slate-400"><i className="fa-solid fa-xmark"></i></button>
             </div>
             
             <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Product Name*</label>
                  <input 
                    className={`w-full p-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-slate-100'} bg-slate-50`}
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-500 block mb-1">Total Price (Inc. GST)*</label>
                    <input 
                      type="number"
                      className={`w-full p-3 rounded-xl border ${errors.price ? 'border-red-500' : 'border-slate-100'} bg-slate-50`}
                      onChange={e => setNewItem({...newItem, priceInclusive: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 block mb-1">GST Rate (%)</label>
                    <select 
                      className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50"
                      onChange={e => setNewItem({...newItem, gstRate: Number(e.target.value)})}
                    >
                      <option value="5">5%</option>
                      <option value="12">12%</option>
                      <option value="18" selected>18%</option>
                      <option value="28">28%</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="text-xs font-bold text-slate-500 block mb-1">Captured Product Image</label>
                   <div className="relative group">
                      <input 
                        type="file" 
                        accept="image/*" 
                        capture="environment" 
                        className="hidden" 
                        id="cam-input"
                        onChange={(e) => {
                          if(e.target.files?.[0]) {
                            const url = URL.createObjectURL(e.target.files[0]);
                            setNewItem({...newItem, image: url});
                          }
                        }}
                      />
                      <label htmlFor="cam-input" className="cursor-pointer block">
                         <div className="h-32 bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center overflow-hidden">
                            {newItem.image ? (
                              <img src={newItem.image} className="w-full h-full object-cover" />
                            ) : (
                              <>
                                <i className="fa-solid fa-camera text-2xl text-slate-300"></i>
                                <span className="text-[10px] text-slate-400 mt-2">Open Back Camera</span>
                              </>
                            )}
                         </div>
                      </label>
                   </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Initial Stock</label>
                  <input 
                    type="number"
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50"
                    onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})}
                  />
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200"
                >
                  Save Product
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Product List */}
      <div className="space-y-3">
        {products.map(p => (
          <div key={p.id} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex gap-4">
              <img src={p.image} className="w-16 h-16 rounded-xl object-cover bg-slate-100" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-bold text-slate-800">{p.name}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${p.stock <= p.lowStockThreshold ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {p.stock} In Stock
                  </span>
                </div>
                <div className="flex justify-between items-end mt-2">
                   <div>
                     <p className="text-sm font-bold text-blue-600">₹{p.priceInclusive.toFixed(2)}</p>
                     <p className="text-[10px] text-slate-400">GST ({p.gstRate}%): ₹{p.gstAmount.toFixed(2)}</p>
                   </div>
                   <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1 border border-slate-100">
                      <button 
                        onClick={() => handleStockAdj(p.id, -1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm text-red-500 font-bold active:bg-red-50"
                      >-</button>
                      <span className="font-bold text-slate-700 min-w-[20px] text-center">{p.stock}</span>
                      <button 
                        onClick={() => handleStockAdj(p.id, 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm text-green-500 font-bold active:bg-green-50"
                      >+</button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemManagement;
