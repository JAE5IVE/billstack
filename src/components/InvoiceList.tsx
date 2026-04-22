import React, { useState } from 'react';
import { Invoice } from '../types';
import { InvoiceListItem } from './InvoiceListItem';
import { Filter } from './Filter';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InvoiceListProps {
  invoices: Invoice[];
  onSelectInvoice: (invoice: Invoice) => void;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({ invoices, onSelectInvoice }) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesFilter = activeFilters.length === 0 || activeFilters.includes(inv.status);
    const matchesSearch = inv.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         inv.client.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold dark:text-white mb-2">Invoices</h1>
          <p className="text-slate-500 dark:text-slate-400">
            {filteredInvoices.length === 0 
              ? 'No invoices found' 
              : `Showing ${filteredInvoices.length} total invoices`}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search invoices..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white w-full md:w-64 transition-all"
            />
          </div>
          <Filter activeFilters={activeFilters} onChange={toggleFilter} />
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredInvoices.length > 0 ? (
            filteredInvoices.map((invoice) => (
              <InvoiceListItem 
                key={invoice.id} 
                invoice={invoice} 
                onSelect={onSelectInvoice} 
              />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-40 h-40 bg-indigo-50 dark:bg-indigo-900/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-6xl">📄</span>
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">There is nothing here</h3>
              <p className="text-slate-500 max-w-xs"> Create an invoice by clicking the **New Invoice** button and get started</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

