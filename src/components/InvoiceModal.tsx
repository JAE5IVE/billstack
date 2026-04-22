import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Trash2, Save, FileText, AlertCircle } from 'lucide-react';
import { Invoice, InvoiceItem, CurrencyCode, CURRENCY_SYMBOLS } from '../types';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (invoice: Partial<Invoice>, status: 'Draft' | 'Pending') => void;
  editInvoice?: Invoice | null;
}

interface FormErrors {
  [key: string]: string;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ isOpen, onClose, onSubmit, editInvoice }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<Partial<Invoice>>({
    description: '',
    client: { name: '', email: '', address: '' },
    items: [{ id: Math.random().toString(), name: '', quantity: 1, price: 0 }],
    status: 'Pending',
    currency: 'GBP',
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (editInvoice) {
      setFormData({ ...editInvoice, currency: editInvoice.currency || 'GBP' });
    } else {
      setFormData({
        description: '',
        client: { name: '', email: '', address: '' },
        items: [{ id: Math.random().toString(), name: '', quantity: 1, price: 0 }],
        status: 'Pending',
        currency: 'GBP',
        dueDate: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString().split('T')[0],
      });
    }
    setErrors({});
  }, [editInvoice, isOpen]);

  // Focus Trap & ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const validateForm = () => {
    const newErrors: FormErrors = {};
    if (!formData.client?.name) newErrors.clientName = "Client's name is required";
    if (!formData.client?.email) {
      newErrors.clientEmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.client.email)) {
      newErrors.clientEmail = "Please enter a valid email address";
    }
    if (!formData.client?.address) newErrors.clientAddress = "Address is required";
    if (!formData.description) newErrors.description = "Project description is required";
    
    if (!formData.items || formData.items.length === 0) {
      newErrors.items = "An item must be added";
    } else {
      formData.items.forEach((item, index) => {
        if (!item.name) newErrors[`item-name-${index}`] = "Item name required";
        if (item.quantity <= 0) newErrors[`item-qty-${index}`] = "Qty > 0";
        if (item.price <= 0) newErrors[`item-price-${index}`] = "Price > 0";
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...(formData.items || []), { id: Math.random().toString(), name: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (id: string) => {
    setFormData({
      ...formData,
      items: formData.items?.filter(item => item.id !== id)
    });
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setFormData({
      ...formData,
      items: formData.items?.map(item => item.id === id ? { ...item, [field]: value } : item)
    });
  };

  const calculateTotal = () => {
    return formData.items?.reduce((sum, item) => sum + (item.quantity * item.price), 0) || 0;
  };

  const handleAction = (status: 'Draft' | 'Pending') => {
    if (status === 'Pending' && !validateForm()) {
      const firstError = document.querySelector('.error-text');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    onSubmit({ ...formData, total: calculateTotal() }, status);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            ref={modalRef}
            aria-modal="true"
            role="dialog"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-full max-w-2xl bg-white dark:bg-[#141625] z-50 overflow-y-auto p-6 md:p-12 shadow-2xl focus:outline-none"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold dark:text-white flex items-center gap-3">
                <FileText className="text-indigo-600" />
                {editInvoice ? `Edit #${editInvoice.id}` : 'New Invoice'}
              </h2>
              <button 
                onClick={onClose} 
                aria-label="Close modal"
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8 pb-12">
              <section className="space-y-4">
                <h3 className="text-indigo-600 font-bold text-sm tracking-wider uppercase">Bill To</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-full">
                    <label className={`block text-sm mb-2 font-medium ${errors.clientName ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      Client's Name
                    </label>
                    <input 
                      type="text" 
                      value={formData.client?.name}
                      onChange={(e) => setFormData({ ...formData, client: { ...formData.client!, name: e.target.value } })}
                      className={`w-full bg-white dark:bg-[#1E2139] border ${errors.clientName ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500'} rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2`}
                    />
                    {errors.clientName && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12}/> {errors.clientName}</p>}
                  </div>
                  <div className="col-span-full">
                    <label className={`block text-sm mb-2 font-medium ${errors.clientEmail ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      Client's Email
                    </label>
                    <input 
                      type="email" 
                      placeholder="e.g. alexgrim@mail.com"
                      value={formData.client?.email}
                      onChange={(e) => setFormData({ ...formData, client: { ...formData.client!, email: e.target.value } })}
                      className={`w-full bg-white dark:bg-[#1E2139] border ${errors.clientEmail ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500'} rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2`}
                    />
                    {errors.clientEmail && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12}/> {errors.clientEmail}</p>}
                  </div>
                  <div className="col-span-full">
                    <label className={`block text-sm mb-2 font-medium ${errors.clientAddress ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      Street Address
                    </label>
                    <input 
                      type="text" 
                      value={formData.client?.address}
                      onChange={(e) => setFormData({ ...formData, client: { ...formData.client!, address: e.target.value } })}
                      className={`w-full bg-white dark:bg-[#1E2139] border ${errors.clientAddress ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500'} rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2`}
                    />
                    {errors.clientAddress && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12}/> {errors.clientAddress}</p>}
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-indigo-600 font-bold text-sm tracking-wider uppercase">Invoice Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-500 dark:text-slate-400 text-sm mb-2 font-medium">Invoice Date</label>
                    <input 
                      type="date" 
                      value={formData.createdAt}
                      onChange={(e) => setFormData({ ...formData, createdAt: e.target.value })}
                      className="w-full bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-slate-400 text-sm mb-2 font-medium">Payment Terms</label>
                    <select className="w-full bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2 focus:ring-indigo-500">
                      <option>Net 30 Days</option>
                      <option>Net 14 Days</option>
                      <option>Net 7 Days</option>
                      <option>Net 1 Day</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-slate-400 text-sm mb-2 font-medium">Currency</label>
                    <select 
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value as CurrencyCode })}
                      className="w-full bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="GBP">GBP (£)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="NGN">NGN (₦)</option>
                    </select>
                  </div>
                  <div className="col-span-full">
                    <label className={`block text-sm mb-2 font-medium ${errors.description ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      Project Description
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Brand Redesign"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className={`w-full bg-white dark:bg-[#1E2139] border ${errors.description ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500'} rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2`}
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12}/> {errors.description}</p>}
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-slate-400 font-bold text-xl">Item List</h3>
                <div className="space-y-4">
                  {formData.items?.map((item, index) => (
                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-slate-50 dark:bg-slate-800/20 p-4 md:p-4 rounded-xl relative group">
                      <div className="md:col-span-12 lg:col-span-5 col-span-1">
                        <label className="block text-slate-500 dark:text-slate-400 text-xs mb-2 font-bold uppercase">Item Name</label>
                        <input 
                          type="text" 
                          value={item.name}
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          className={`w-full bg-white dark:bg-[#1E2139] border ${errors[`item-name-${index}`] ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'} rounded-lg p-3 dark:text-white outline-none transition-all focus:ring-2 focus:ring-indigo-500`}
                        />
                      </div>
                      <div className="grid grid-cols-3 md:col-span-12 lg:col-span-6 gap-4">
                        <div>
                          <label className="block text-slate-500 dark:text-slate-400 text-xs mb-2 font-bold uppercase">Qty.</label>
                          <input 
                            type="number" 
                            value={item.quantity}
                            min="1"
                            onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                            className="w-full bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg p-3 dark:text-white outline-none text-center focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-500 dark:text-slate-400 text-xs mb-2 font-bold uppercase">Price</label>
                          <input 
                            type="number" 
                            step="0.01"
                            value={item.price}
                            onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                            className="w-full bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg p-3 dark:text-white outline-none text-right focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-500 dark:text-slate-400 text-xs mb-2 font-bold uppercase">Total</label>
                          <div className="p-3 text-slate-900 dark:text-white font-bold text-right truncate">
                            {CURRENCY_SYMBOLS[formData.currency || 'GBP']}{(item.quantity * item.price).toFixed(2)}
                          </div>
                        </div>
                      </div>
                      <div className="md:col-span-12 lg:col-span-1 flex justify-end md:justify-center">
                        <button 
                          type="button" 
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors bg-red-50 dark:bg-red-900/10 md:bg-transparent rounded-lg"
                          aria-label="Remove item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {errors.items && <p className="text-red-500 text-xs font-medium text-center">{errors.items}</p>}
                </div>
                <button 
                  type="button" 
                  onClick={addItem}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-[#252945] dark:text-slate-300 py-4 rounded-full font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm"
                >
                  <Plus size={18} /> Add New Item
                </button>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-12 sticky bottom-0 bg-white dark:bg-[#141625] border-t border-slate-100 dark:border-slate-800 mt-12 py-6">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-slate-100 dark:bg-[#252945] text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 transition-all"
                >
                  Discard
                </button>
                <div className="flex gap-3">
                  <button 
                    type="button"
                    onClick={() => handleAction('Draft')}
                    className="px-6 py-3 rounded-full bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all"
                  >
                    Save as Draft
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleAction('Pending')}
                    className="flex items-center gap-2 px-8 py-3 rounded-full bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                  >
                    <Save size={18} /> {editInvoice ? 'Save Changes' : 'Save & Send'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

