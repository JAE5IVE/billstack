import React from 'react';
import { motion } from 'motion/react';
import { Invoice, CURRENCY_SYMBOLS } from '../types';
import { StatusBadge } from './StatusBadge';
import { ChevronRight } from 'lucide-react';

interface InvoiceListItemProps {
  invoice: Invoice;
  onSelect: (invoice: Invoice) => void;
}

export const InvoiceListItem: React.FC<InvoiceListItemProps> = ({ invoice, onSelect }) => {
  const currencySymbol = CURRENCY_SYMBOLS[invoice.currency || 'GBP'];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, borderColor: '#6366f1' }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(invoice)}
      className="bg-white dark:bg-[#1E2139] p-4 md:p-6 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-2 md:flex md:flex-wrap items-center gap-4 cursor-pointer transition-all shadow-sm shadow-slate-200/50 dark:shadow-none"
    >
      <div className="md:flex-1 order-1">
        <span className="text-slate-400 font-bold">#</span>
        <span className="dark:text-white font-bold">{invoice.id}</span>
      </div>
      
      <div className="md:flex-1 order-3 md:order-2 text-slate-500 dark:text-slate-400 text-sm">
        <span className="md:hidden">Due </span>{new Date(invoice.dueDate).toLocaleDateString()}
      </div>

      <div className="md:flex-1 order-2 md:order-3 dark:text-white text-right md:text-left">
        {invoice.client.name}
      </div>

      <div className="md:flex-1 order-4 md:order-4 text-lg font-bold dark:text-white">
        {currencySymbol}{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </div>

      <div className="order-5 md:order-5 md:w-[110px] flex justify-end md:justify-center">
        <StatusBadge status={invoice.status} />
      </div>

      <div className="hidden md:block md:order-6 text-indigo-600">
        <ChevronRight size={20} />
      </div>
    </motion.div>
  );
};
