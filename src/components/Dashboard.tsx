import React from 'react';
import { StatsCard } from './StatsCard';
import { InvoiceListItem } from './InvoiceListItem';
import { Invoice, CURRENCY_SYMBOLS, CurrencyCode } from '../types';
import { TrendingUp, Clock, FileCheck, AlertCircle } from 'lucide-react';

interface DashboardProps {
  invoices: Invoice[];
  onSelectInvoice: (invoice: Invoice) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ invoices, onSelectInvoice }) => {
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const pendingAmount = invoices
    .filter(inv => inv.status === 'Pending')
    .reduce((sum, inv) => sum + inv.total, 0);
  const paidCount = invoices.filter(inv => inv.status === 'Paid').length;
  const overdueCount = invoices.filter(inv => inv.status === 'Overdue').length;

  const totalItems = invoices.reduce((sum, inv) => sum + inv.items.length, 0);
  const uniqueClients = new Set(invoices.map(inv => inv.client.email)).size;

  // Determine which currency symbol to show on dashboard. 
  // If all are the same, use that. Otherwise default to GBP.
  const currencies = new Set<CurrencyCode>(invoices.map(inv => inv.currency || 'GBP'));
  const dashboardSymbol = currencies.size === 1 
    ? CURRENCY_SYMBOLS[Array.from(currencies)[0]] 
    : (invoices.length > 0 ? 'Σ' : '£'); // Σ as mixed/total or default £

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold dark:text-white mb-2">Welcome back!</h1>
        <p className="text-slate-500 dark:text-slate-400">Here's what's happening with your invoices today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Invoiced" 
          value={`${dashboardSymbol}${totalInvoiced.toLocaleString()}`} 
          icon={TrendingUp} 
          color="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
        />
        <StatsCard 
          title="Pending Amount" 
          value={`${dashboardSymbol}${pendingAmount.toLocaleString()}`} 
          icon={Clock} 
          color="bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
        />
        <StatsCard 
          title="Paid Invoices" 
          value={paidCount.toString()} 
          icon={FileCheck} 
          color="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
        />
        <StatsCard 
          title="Overdue" 
          value={overdueCount.toString()} 
          icon={AlertCircle} 
          color="bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-white">Recent Invoices</h2>
            <button className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm">View All</button>
          </div>
          <div className="space-y-4">
            {invoices.slice(0, 3).map((invoice) => (
              <InvoiceListItem 
                key={invoice.id} 
                invoice={invoice} 
                onSelect={onSelectInvoice} 
              />
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E2139] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm self-start">
          <h2 className="text-xl font-bold dark:text-white mb-6">Quick Overview</h2>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400">Total Items</span>
              <span className="font-bold dark:text-white">{totalItems}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400">Total Clients</span>
              <span className="font-bold dark:text-white">{uniqueClients}</span>
            </div>
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-xl">
                <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-1">Your next payout</p>
                <p className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{dashboardSymbol}{totalInvoiced.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="text-xs text-slate-500 mt-2">Expected on -</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
