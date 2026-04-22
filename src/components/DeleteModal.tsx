import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TriangleAlert } from 'lucide-react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  invoiceId: string;
}

export const DeleteModal: React.FC<DeleteModalProps> = ({ isOpen, onClose, onConfirm, invoiceId }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      // Focus trap setup could go here
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <div className="fixed inset-0 flex items-center justify-center z-[70] p-4">
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-[#1E2139] p-8 rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-center gap-4 mb-6 text-red-500">
                <div className="p-3 bg-red-50 dark:bg-red-500/10 rounded-xl">
                  <TriangleAlert size={28} />
                </div>
                <h2 className="text-2xl font-bold dark:text-white">Confirm Deletion</h2>
              </div>
              
              <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                Are you sure you want to delete invoice <span className="font-bold text-slate-700 dark:text-slate-200">#{invoiceId}</span>? 
                This action cannot be undone and will permanently remove the data from our records.
              </p>

              <div className="flex justify-end gap-4">
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-slate-100 dark:bg-[#252945] text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  className="px-6 py-3 rounded-full bg-red-500 text-white font-bold hover:bg-red-400 transition-all shadow-lg shadow-red-500/20"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
