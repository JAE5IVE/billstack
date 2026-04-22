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
      className="bg-white dark:bg-[#1E2139] p-4 md:p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4 cursor-pointer transition-all shadow-sm shadow-slate-200/50 dark:shadow-none"
    >
      <div className="flex-1 min-w-[120px]">
        <span className="text-slate-400 font-bold">#</span>
        <span className="dark:text-white font-bold">{invoice.id}</span>
      </div>
      
      <div className="flex-1 min-w-[120px] text-slate-500 dark:text-slate-400 text-sm">
        Due {new Date(invoice.dueDate).toLocaleDateString()}
      </div>

      <div className="flex-1 min-w-[150px] dark:text-white">
        {invoice.client.name}
      </div>

      <div className="flex-1 min-w-[100px] text-lg font-bold dark:text-white">
        {currencySymbol}{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </div>

      <div className="w-[110px]">
        <StatusBadge status={invoice.status} />
      </div>

      <div className="text-indigo-600">
        <ChevronRight size={20} />
      </div>
    </motion.div>
  );
};
