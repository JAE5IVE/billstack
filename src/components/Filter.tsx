import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface FilterProps {
  activeFilters: string[];
  onChange: (filter: string) => void;
}

export const Filter: React.FC<FilterProps> = ({ activeFilters, onChange }) => {
  const options = ['Draft', 'Pending', 'Paid'];

  return (
    <div className="relative group">
      <button className="flex items-center gap-3 px-4 py-2 bg-white dark:bg-[#1E2139] border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 font-bold hover:border-indigo-400 transition-all">
        Filter <span className="hidden md:inline">by status</span>
        <motion.span 
          animate={{ rotate: activeFilters.length > 0 ? 180 : 0 }}
          className="text-indigo-600"
        >
          ▼
        </motion.span>
      </button>

      <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#252945] rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-4 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all z-20">
        <div className="space-y-3">
          {options.map((option) => (
            <label key={option} className="flex items-center gap-3 cursor-pointer group/item">
              <div 
                onClick={() => onChange(option)}
                className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${
                  activeFilters.includes(option)
                    ? 'bg-indigo-600 border-indigo-600'
                    : 'border-slate-200 dark:border-slate-800 group-hover/item:border-indigo-400'
                }`}
              >
                {activeFilters.includes(option) && <Check size={14} className="text-white" />}
              </div>
              <span className={`text-sm font-bold ${
                activeFilters.includes(option) ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300'
              }`}>
                {option}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
