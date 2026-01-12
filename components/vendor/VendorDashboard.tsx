
import React, { useState } from 'react';
import { Product } from '../../types';
import ItemManagement from './ItemManagement';
import BillingSystem from './BillingSystem';

interface VendorDashboardProps {
  onLogout: () => void;
}

const VendorDashboard: React.FC<VendorDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'items' | 'billing'>('home');
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Cotton Shirt', image: 'https://picsum.photos/100/100?1', priceInclusive: 1180, basePrice: 1000, gstAmount: 180, gstRate: 18, stock: 5, lowStockThreshold: 10 },
    { id: '2', name: 'Jeans Blue', image: 'https://picsum.photos/100/100?2', priceInclusive: 2360, basePrice: 2000, gstAmount: 360, gstRate: 18, stock: 15, lowStockThreshold: 10 }
  ]);

  const lowStockItems = products.filter(p => p.stock <= p.lowStockThreshold);

  return (
    <div className="flex flex-col min-h-screen bg-slate-100 max-w-md mx-auto relative border-x border-slate-200">
      {/* Header */}
      <header className="bg-white p-4 sticky top-0 z-30 flex justify-between items-center shadow-sm">
        <h1 className="text-lg font-bold text-blue-700">GST-Smart Mobile</h1>
        <button onClick={onLogout} className="text-slate-400"><i className="fa-solid fa-power-off"></i></button>
      </header>

      <main className="flex-1 pb-24 overflow-y-auto no-scrollbar">
        {activeTab === 'home' && (
          <div className="p-4 space-y-6">
            {/* Low Stock Alert Banner */}
            {lowStockItems.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm animate-pulse">
                <div className="flex items-center">
                  <i className="fa-solid fa-triangle-exclamation text-red-500 mr-2"></i>
                  <h3 className="font-bold text-red-800">Low Stock Alert!</h3>
                </div>
                <p className="text-sm text-red-600 mt-1">{lowStockItems.length} items require attention.</p>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Today's Sales</p>
                <p className="text-xl font-bold text-slate-800">₹14,250</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Orders</p>
                <p className="text-xl font-bold text-slate-800">12</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
               <button 
                onClick={() => setActiveTab('billing')}
                className="flex flex-col items-center justify-center bg-blue-600 text-white p-6 rounded-2xl shadow-lg transition-transform active:scale-95"
               >
                 <i className="fa-solid fa-file-invoice text-3xl mb-2"></i>
                 <span className="font-semibold">New Bill</span>
               </button>
               <button 
                onClick={() => setActiveTab('items')}
                className="flex flex-col items-center justify-center bg-white text-blue-600 p-6 rounded-2xl shadow-sm border border-blue-50 transition-transform active:scale-95"
               >
                 <i className="fa-solid fa-box text-3xl mb-2"></i>
                 <span className="font-semibold text-slate-700">Inventory</span>
               </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
               <div className="p-4 border-b border-slate-50 font-bold text-slate-700 flex justify-between items-center">
                  Recent Activity
                  <span className="text-xs font-normal text-blue-500">View All</span>
               </div>
               <div className="divide-y divide-slate-50">
                  {[1,2,3].map(i => (
                    <div key={i} className="p-4 flex justify-between items-center">
                       <div>
                          <p className="text-sm font-semibold">Invoice #LB-WP/00{i}</p>
                          <p className="text-xs text-slate-400">2 mins ago</p>
                       </div>
                       <p className="text-sm font-bold text-green-600">+₹{1200 * i}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'items' && (
          <ItemManagement products={products} setProducts={setProducts} />
        )}

        {activeTab === 'billing' && (
          <BillingSystem products={products} setProducts={setProducts} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 flex justify-around p-2 z-50 shadow-2xl">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('items')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'items' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-list-check text-xl"></i>
          <span className="text-[10px] mt-1 font-medium">Inventory</span>
        </button>
        <button 
          onClick={() => setActiveTab('billing')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'billing' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-receipt text-xl"></i>
          <span className="text-[10px] mt-1 font-medium">Billing</span>
        </button>
      </nav>
    </div>
  );
};

export default VendorDashboard;
