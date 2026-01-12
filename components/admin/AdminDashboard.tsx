
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

interface AdminDashboardProps {
  onLogout: () => void;
}

interface Vendor {
  id: string;
  businessName: string;
  gstin: string;
  registrationDate: string;
  status: 'Active' | 'Inactive';
  revenue: string;
}

const initialVendors: Vendor[] = [
  { id: '1', businessName: 'ElectroHub', gstin: '07AABC1234D1Z1', registrationDate: '2023-10-12', status: 'Active', revenue: '₹1,24,000' },
  { id: '2', businessName: 'FashionPoint', gstin: '27GHIJ5678K2Z2', registrationDate: '2023-11-05', status: 'Active', revenue: '₹98,500' },
  { id: '3', businessName: 'GrocyWorld', gstin: '33MNOP9012Q3Z3', registrationDate: '2023-12-01', status: 'Inactive', revenue: '₹42,300' },
  { id: '4', businessName: 'WellnessMart', gstin: '19RSTU3456V4Z4', registrationDate: '2024-01-15', status: 'Active', revenue: '₹12,400' }
];

const data = [
  { name: 'Mon', sales: 4000, vendors: 24, orders: 120 },
  { name: 'Tue', sales: 3000, vendors: 13, orders: 98 },
  { name: 'Wed', sales: 2000, vendors: 98, orders: 86 },
  { name: 'Thu', sales: 2780, vendors: 39, orders: 105 },
  { name: 'Fri', sales: 1890, vendors: 48, orders: 112 },
  { name: 'Sat', sales: 2390, vendors: 38, orders: 150 },
  { name: 'Sun', sales: 3490, vendors: 43, orders: 145 },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vendors'>('dashboard');
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);

  const [formData, setFormData] = useState({
    businessName: '',
    gstin: '',
    status: 'Active' as 'Active' | 'Inactive'
  });

  const handleOpenModal = (vendor?: Vendor) => {
    if (vendor) {
      setEditingVendor(vendor);
      setFormData({ businessName: vendor.businessName, gstin: vendor.gstin, status: vendor.status });
    } else {
      setEditingVendor(null);
      setFormData({ businessName: '', gstin: '', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const handleSaveVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVendor) {
      setVendors(vendors.map(v => v.id === editingVendor.id ? { ...v, ...formData } : v));
    } else {
      const newVendor: Vendor = {
        id: Date.now().toString(),
        businessName: formData.businessName,
        gstin: formData.gstin,
        status: formData.status,
        registrationDate: new Date().toISOString().split('T')[0],
        revenue: '₹0'
      };
      setVendors([...vendors, newVendor]);
    }
    setIsModalOpen(false);
  };

  const toggleVendorStatus = (id: string) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, status: v.status === 'Active' ? 'Inactive' : 'Active' } : v));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden lg:flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-black tracking-tighter text-blue-400">ADMIN PANEL</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-chart-line w-5"></i> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('vendors')}
            className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'vendors' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-users w-5"></i> Vendor Management
          </button>
          <button className="w-full text-left p-3 rounded-lg text-slate-400 hover:bg-slate-800 transition-colors flex items-center gap-3">
            <i className="fa-solid fa-file-contract w-5"></i> GST Reports
          </button>
          <button className="w-full text-left p-3 rounded-lg text-slate-400 hover:bg-slate-800 transition-colors flex items-center gap-3">
            <i className="fa-solid fa-gear w-5"></i> System Settings
          </button>
        </nav>
        <div className="p-6 border-t border-slate-800">
          <button onClick={onLogout} className="text-red-400 flex items-center gap-2 font-bold hover:text-red-300">
             <i className="fa-solid fa-power-off"></i> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 p-6 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-800">
            {activeTab === 'dashboard' ? 'System Monitoring' : 'Vendor Administration'}
          </h2>
          <div className="flex items-center gap-4">
             <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold border border-green-100 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span> Live
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                <img src="https://picsum.photos/40/40?admin" alt="Admin" />
             </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {activeTab === 'dashboard' ? (
            <>
              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <p className="text-sm font-bold text-slate-400 mb-1">Total Revenue</p>
                   <h3 className="text-3xl font-black text-slate-800">₹4,28,400</h3>
                   <p className="text-xs text-green-500 mt-2 font-bold">+12% from last month</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <p className="text-sm font-bold text-slate-400 mb-1">Active Vendors</p>
                   <h3 className="text-3xl font-black text-slate-800">{vendors.filter(v => v.status === 'Active').length}</h3>
                   <p className="text-xs text-blue-500 mt-2 font-bold">Real-time sync</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <p className="text-sm font-bold text-slate-400 mb-1">Monthly Invoices</p>
                   <h3 className="text-3xl font-black text-slate-800">12,504</h3>
                   <p className="text-xs text-slate-500 mt-2">Avg 416/day</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <p className="text-sm font-bold text-slate-400 mb-1">GST Collected</p>
                   <h3 className="text-3xl font-black text-blue-600">₹77,112</h3>
                   <p className="text-xs text-indigo-500 mt-2 font-bold">Q3 Projected</p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-6">Revenue Overview</h4>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-6">Vendors vs Orders</h4>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Legend />
                        <Bar dataKey="vendors" fill="#818cf8" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h4 className="font-bold text-slate-800">Vendor Directory</h4>
                <button 
                  onClick={() => handleOpenModal()}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors"
                >
                  <i className="fa-solid fa-user-plus"></i> New Vendor
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 text-left text-slate-400 text-xs uppercase tracking-widest">
                      <th className="px-6 py-4">Business Name</th>
                      <th className="px-6 py-4">GSTIN</th>
                      <th className="px-6 py-4">Reg. Date</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vendors.map((vendor) => (
                      <tr key={vendor.id} className="hover:bg-slate-50 transition-colors">
                         <td className="px-6 py-4 font-bold text-slate-700">{vendor.businessName}</td>
                         <td className="px-6 py-4 text-slate-500 font-mono text-sm">{vendor.gstin}</td>
                         <td className="px-6 py-4 text-slate-500 text-sm">{vendor.registrationDate}</td>
                         <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${vendor.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {vendor.status}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-right flex justify-end gap-2">
                            <button 
                              onClick={() => handleOpenModal(vendor)}
                              className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors"
                            >
                              <i className="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button 
                              onClick={() => toggleVendorStatus(vendor.id)}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${vendor.status === 'Active' ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
                              title={vendor.status === 'Active' ? 'Deactivate' : 'Activate'}
                            >
                              <i className={`fa-solid ${vendor.status === 'Active' ? 'fa-user-slash' : 'fa-user-check'}`}></i>
                            </button>
                         </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Vendor Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">{editingVendor ? 'Edit Vendor' : 'Onboard New Vendor'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><i className="fa-solid fa-xmark"></i></button>
            </div>
            <form onSubmit={handleSaveVendor} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Business Name</label>
                <input 
                  required
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={formData.businessName}
                  onChange={e => setFormData({...formData, businessName: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">GSTIN</label>
                <input 
                  required
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
                  value={formData.gstin}
                  onChange={e => setFormData({...formData, gstin: e.target.value.toUpperCase()})}
                  maxLength={15}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Account Status</label>
                <select 
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as 'Active' | 'Inactive'})}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)} 
                  className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
                >
                  {editingVendor ? 'Update Vendor' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
