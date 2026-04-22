import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Invoice, CURRENCY_SYMBOLS } from '../types';
import { StatusBadge } from './StatusBadge';
import { ArrowLeft, Printer, Send, Trash2, Edit } from 'lucide-react';

interface InvoiceDetailProps {
  invoice: Invoice;
  onBack: () => void;
  onEdit: (invoice: Invoice) => void;
  onDelete: (id: string) => void;
  onMarkPaid: (id: string) => void;
}

export const InvoiceDetail: React.FC<InvoiceDetailProps> = ({ 
  invoice, 
  onBack, 
  onEdit, 
  onDelete, 
  onMarkPaid 
}) => {
  const currencySymbol = CURRENCY_SYMBOLS[invoice.currency || 'GBP'];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-semibold group mb-8"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Go back
      </button>

      <div className="bg-white dark:bg-[#1E2139] p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-slate-500 dark:text-slate-400">Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onEdit(invoice)}
            className="px-6 py-3 rounded-full bg-slate-100 dark:bg-[#252945] text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-[#dfe3fa] dark:hover:text-[#7e88c3] transition-all"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(invoice.id)}
            className="px-6 py-3 rounded-full bg-red-500 text-white font-bold hover:bg-red-400 transition-all focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Delete
          </button>
          {invoice.status !== 'Paid' && (
            <button 
              onClick={() => onMarkPaid(invoice.id)}
              className="px-6 py-3 rounded-full bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
            >
              Mark as Paid
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2139] p-8 md:p-12 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
          <div>
            <div className="mb-2">
              <span className="text-slate-400 font-bold text-xl">#</span>
              <span className="dark:text-white font-bold text-xl">{invoice.id}</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">{invoice.description}</p>
          </div>
          <div className="text-right text-slate-500 dark:text-slate-400 text-sm">
            <p>{invoice.client.address}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          <div className="space-y-8">
            <div>
              <p className="text-slate-500 dark:text-slate-400 mb-2">Invoice Date</p>
              <h3 className="dark:text-white text-xl font-bold">{new Date(invoice.createdAt).toLocaleDateString()}</h3>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 mb-2">Payment Due</p>
              <h3 className="dark:text-white text-xl font-bold">{new Date(invoice.dueDate).toLocaleDateString()}</h3>
            </div>
          </div>
          
          <div>
            <p className="text-slate-500 dark:text-slate-400 mb-2">Bill To</p>
            <h3 className="dark:text-white text-xl font-bold mb-2">{invoice.client.name}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{invoice.client.address}</p>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-slate-500 dark:text-slate-400 mb-2">Sent to</p>
            <h3 className="dark:text-white text-xl font-bold break-all">{invoice.client.email}</h3>
          </div>
        </div>

        <div className="mt-8">
          {/* Desktop Table View */}
          <div className="hidden md:block bg-slate-50 dark:bg-[#252945] rounded-t-xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-500 dark:text-slate-400 text-sm">
                  <th className="p-6 font-medium">Item Name</th>
                  <th className="p-6 font-medium text-center">QTY.</th>
                  <th className="p-6 font-medium text-right">Price</th>
                  <th className="p-6 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id} className="dark:text-white border-t border-slate-100 dark:border-slate-800">
                    <td className="p-6 font-bold">{item.name}</td>
                    <td className="p-6 text-center text-slate-500 dark:text-slate-400 font-bold">{item.quantity}</td>
                    <td className="p-6 text-right text-slate-500 dark:text-slate-400 font-bold">{currencySymbol}{item.price.toFixed(2)}</td>
                    <td className="p-6 text-right font-bold">{currencySymbol}{(item.quantity * item.price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile List View */}
          <div className="md:hidden space-y-4 bg-slate-50 dark:bg-[#252945] p-6 rounded-t-xl">
            {invoice.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <p className="font-bold dark:text-white">{item.name}</p>
                  <p className="text-slate-500 dark:text-slate-400 font-bold">
                    {item.quantity} x {currencySymbol}{item.price.toFixed(2)}
                  </p>
                </div>
                <p className="font-bold dark:text-white">
                  {currencySymbol}{(item.quantity * item.price).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 dark:bg-[#0C0E16] p-8 md:p-12 rounded-b-xl flex items-center justify-between text-white">
            <span className="font-medium text-sm md:text-base">Amount Due</span>
            <span className="text-2xl md:text-3xl font-bold">{currencySymbol}{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
          <button className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-indigo-600 transition-colors">
            <Printer size={18} /> Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-indigo-600 transition-colors">
            <Send size={18} /> Resend
          </button>
        </div>
      </div>
    </motion.div>
  );
};
