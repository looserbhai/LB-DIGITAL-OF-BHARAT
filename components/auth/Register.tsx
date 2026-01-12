
import React, { useState } from 'react';

interface RegisterProps {
  onRegister: () => void;
  onSwitch: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onSwitch }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    gstin: '',
    mobile: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.businessName) newErrors.businessName = 'Mandatory';
    if (!formData.gstin) newErrors.gstin = 'GST Number Mandatory';
    if (!formData.mobile) newErrors.mobile = 'Mandatory';
    if (!formData.password) newErrors.password = 'Mandatory';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onRegister();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Vendor Onboarding</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-slate-600 font-medium">Business Name*</label>
            <input
              className={`w-full p-3 rounded-lg border ${errors.businessName ? 'border-red-500' : 'border-slate-200'}`}
              placeholder="e.g. Acme Stores"
              onChange={e => setFormData({...formData, businessName: e.target.value})}
            />
            {errors.businessName && <span className="text-red-500 text-xs">{errors.businessName}</span>}
          </div>
          <div>
            <label className="text-sm text-slate-600 font-medium">GSTIN*</label>
            <input
              className={`w-full p-3 rounded-lg border ${errors.gstin ? 'border-red-500' : 'border-slate-200'}`}
              placeholder="Enter 15 digit GSTIN"
              onChange={e => setFormData({...formData, gstin: e.target.value})}
            />
            {errors.gstin && <span className="text-red-500 text-xs">{errors.gstin}</span>}
          </div>
          <div>
            <label className="text-sm text-slate-600 font-medium">Mobile Number*</label>
            <input
              className={`w-full p-3 rounded-lg border ${errors.mobile ? 'border-red-500' : 'border-slate-200'}`}
              type="tel"
              onChange={e => setFormData({...formData, mobile: e.target.value})}
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold">Register Business</button>
        </form>
        <button onClick={onSwitch} className="w-full mt-4 text-slate-500 text-sm">Already registered? Log in</button>
      </div>
    </div>
  );
};

export default Register;
