import React from 'react';
import { InvoiceStatus } from '../types';

interface StatusBadgeProps {
  status: InvoiceStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles = {
    Paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
    Pending: 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400',
    Draft: 'bg-slate-100 text-slate-700 dark:bg-slate-500/10 dark:text-slate-400',
    Overdue: 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400',
  };

  return (
    <div className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'Paid' ? 'bg-emerald-500' : 
        status === 'Pending' ? 'bg-orange-500' : 
        status === 'Draft' ? 'bg-slate-500' : 'bg-red-500'
      }`} />
      {status}
    </div>
  );
};
