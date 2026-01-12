
import React, { useState } from 'react';
import { Product, Customer } from '../../types';

interface BillingSystemProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const BillingSystem: React.FC<BillingSystemProps> = ({ products, setProducts }) => {
  const [step, setStep] = useState(1);
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [customer, setCustomer] = useState<Customer>({ name: '', mobile: '', address: '' });
  const [invoiceNo] = useState(`LB-WP/${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`);

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === p.id);
      if (existing) {
        return prev.map(item => item.product.id === p.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product: p, qty: 1 }];
    });
  };

  const calculateTotals = () => {
    let subTotal = 0;
    let totalGst = 0;
    cart.forEach(item => {
      subTotal += item.product.priceInclusive * item.qty;
      totalGst += item.product.gstAmount * item.qty;
    });
    return { subTotal, totalGst };
  };

  const totals = calculateTotals();

  return (
    <div className="flex flex-col h-full bg-slate-50 min-h-[calc(100vh-140px)]">
      {/* Steps Indicator */}
      <div className="flex justify-between px-8 py-4 bg-white border-b border-slate-100">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex flex-col items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {s}
            </div>
            <span className={`text-[10px] font-bold ${step >= s ? 'text-blue-600' : 'text-slate-400'}`}>
              {s === 1 ? 'Items' : s === 2 ? 'Customer' : 'Invoice'}
            </span>
          </div>
        ))}
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-slate-800">Select Products</h3>
            <div className="grid grid-cols-2 gap-3">
              {products.map(p => (
                <button 
                  key={p.id}
                  onClick={() => addToCart(p)}
                  className="bg-white p-3 rounded-2xl border border-slate-100 text-left shadow-sm active:ring-2 active:ring-blue-400"
                >
                  <img src={p.image} className="w-full h-24 object-cover rounded-lg mb-2" />
                  <p className="text-xs font-bold text-slate-800 truncate">{p.name}</p>
                  <p className="text-sm font-bold text-blue-600">₹{p.priceInclusive}</p>
                  <div className="mt-2 text-[9px] text-slate-400 flex justify-between">
                    <span>Stock: {p.stock}</span>
                    <i className="fa-solid fa-plus-circle text-blue-500 text-sm"></i>
                  </div>
                </button>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-4">
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg flex justify-between items-center px-6"
                >
                  <span>{cart.length} Items Selected</span>
                  <div className="flex items-center gap-2">
                    <span>Next</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                </button>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
             <h3 className="font-bold text-lg text-slate-800">Customer Details</h3>
             <div className="space-y-3 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
               <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Customer Name</label>
                  <input 
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:border-blue-300"
                    placeholder="John Doe"
                    onChange={e => setCustomer({...customer, name: e.target.value})}
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Mobile Number</label>
                  <input 
                    type="tel"
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:border-blue-300"
                    placeholder="9876543210"
                    onChange={e => setCustomer({...customer, mobile: e.target.value})}
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Address (Optional)</label>
                  <textarea 
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:border-blue-300"
                    placeholder="Enter city/area"
                    onChange={e => setCustomer({...customer, address: e.target.value})}
                  ></textarea>
               </div>
             </div>
             <div className="flex gap-3 pt-4">
               <button onClick={() => setStep(1)} className="flex-1 py-4 font-bold text-slate-500">Back</button>
               <button 
                onClick={() => setStep(3)}
                className="flex-[2] bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg"
               >Generate Invoice</button>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden" id="printable-invoice">
                {/* Invoice Watermark/Seal */}
                <div className="absolute top-4 right-4 text-green-500/20 -rotate-12 border-2 border-green-500/20 px-2 rounded font-bold">PAID</div>
                
                <div className="text-center mb-6">
                  <h2 className="text-xl font-black text-slate-800">TAX INVOICE</h2>
                  <p className="text-xs text-slate-400">Invoice No: <span className="text-slate-700 font-bold">{invoiceNo}</span></p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[10px] mb-6 border-b border-slate-100 pb-4">
                  <div>
                    <p className="font-bold text-slate-400 uppercase">Billed From:</p>
                    <p className="font-bold text-slate-800">Acme Vendor Store</p>
                    <p>GSTIN: 07AABC1234D1Z1</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-400 uppercase">Billed To:</p>
                    <p className="font-bold text-slate-800">{customer.name || 'Walk-in Customer'}</p>
                    <p>{customer.mobile}</p>
                  </div>
                </div>

                <table className="w-full text-xs mb-6">
                  <thead className="border-b border-slate-100">
                    <tr className="text-left text-slate-400">
                      <th className="py-2">Item</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {cart.map(item => (
                      <tr key={item.product.id}>
                        <td className="py-2 font-medium">{item.product.name}</td>
                        <td className="py-2 text-center">{item.qty}</td>
                        <td className="py-2 text-right font-bold">₹{(item.product.priceInclusive * item.qty).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="space-y-2 border-t border-slate-100 pt-4">
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Subtotal (Pre-tax)</span>
                      <span className="font-bold text-slate-700">₹{(totals.subTotal - totals.totalGst).toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-[10px] text-blue-600">
                      <span>SGST (9%)</span>
                      <span>₹{(totals.totalGst / 2).toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-[10px] text-blue-600">
                      <span>CGST (9%)</span>
                      <span>₹{(totals.totalGst / 2).toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-lg font-black border-t-2 border-slate-800 pt-2 mt-2">
                      <span>Grand Total</span>
                      <span>₹{totals.subTotal.toFixed(2)}</span>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-3 pb-8">
               <button 
                onClick={() => window.print()}
                className="bg-slate-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
               >
                 <i className="fa-solid fa-print"></i> Print
               </button>
               <button 
                onClick={() => window.open(`https://wa.me/?text=Your invoice ${invoiceNo} total ₹${totals.subTotal} is ready.`)}
                className="bg-green-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
               >
                 <i className="fa-brands fa-whatsapp"></i> WhatsApp
               </button>
               <button 
                onClick={() => window.location.reload()}
                className="col-span-2 bg-blue-100 text-blue-700 py-4 rounded-2xl font-bold"
               >New Billing Session</button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BillingSystem;
