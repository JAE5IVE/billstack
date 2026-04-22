/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { InvoiceList } from './components/InvoiceList';
import { InvoiceDetail } from './components/InvoiceDetail';
import { InvoiceModal } from './components/InvoiceModal';
import { DeleteModal } from './components/DeleteModal';
import { Invoice } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editInvoice, setEditInvoice] = useState<Invoice | null>(null);
  const [invoiceToDelete, setInvoiceToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchInvoices();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const fetchInvoices = async () => {
    try {
      const res = await fetch('/api/invoices');
      const data = await res.json();
      setInvoices(data);
    } catch (error) {
      console.error('Failed to fetch invoices', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
  };

  const handleCreateOrUpdateInvoice = async (data: Partial<Invoice>, status: 'Draft' | 'Pending') => {
    const payload = { ...data, status };
    try {
      if (editInvoice) {
        await fetch(`/api/invoices/${editInvoice.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/invoices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setIsModalOpen(false);
      setEditInvoice(null);
      fetchInvoices();
      if (selectedInvoice) {
        setSelectedInvoice(prev => prev ? { ...prev, ...payload } as Invoice : null);
      }
    } catch (error) {
      console.error('Failed to save invoice', error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!invoiceToDelete) return;
    try {
      await fetch(`/api/invoices/${invoiceToDelete}`, { method: 'DELETE' });
      setInvoiceToDelete(null);
      setSelectedInvoice(null);
      fetchInvoices();
    } catch (error) {
      console.error('Failed to delete invoice', error);
    }
  };

  const handleMarkPaid = async (id: string) => {
    try {
      await fetch(`/api/invoices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Paid' }),
      });
      fetchInvoices();
      if (selectedInvoice?.id === id) {
        setSelectedInvoice(prev => prev ? { ...prev, status: 'Paid' } : null);
      }
    } catch (error) {
      console.error('Failed to mark as paid', error);
    }
  };

  const handleEdit = (invoice: Invoice) => {
    setEditInvoice(invoice);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-[#141625]">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 dark:bg-[#141625] transition-colors duration-300 overflow-hidden font-sans">
      <Sidebar 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedInvoice(null);
        }}
        onNewInvoice={() => {
          setEditInvoice(null);
          setIsModalOpen(true);
        }}
      />

      <main className="flex-1 overflow-y-auto p-6 md:p-12 relative">
        <AnimatePresence mode="wait">
          {selectedInvoice ? (
            <InvoiceDetail 
              key="detail"
              invoice={selectedInvoice}
              onBack={() => setSelectedInvoice(null)}
              onEdit={handleEdit}
              onDelete={(id) => setInvoiceToDelete(id)}
              onMarkPaid={handleMarkPaid}
            />
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && (
                <Dashboard invoices={invoices} onSelectInvoice={handleSelectInvoice} />
              )}
              {activeTab === 'invoices' && (
                <InvoiceList invoices={invoices} onSelectInvoice={handleSelectInvoice} />
              )}
              {activeTab === 'settings' && (
                <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                  <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-6">
                    <span className="text-3xl">⚙️</span>
                  </div>
                  <h2 className="text-2xl font-bold dark:text-white mb-2">Settings</h2>
                  <p className="text-slate-500 dark:text-slate-400">Manage your profile and payment preferences.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <InvoiceModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditInvoice(null);
        }}
        onSubmit={handleCreateOrUpdateInvoice}
        editInvoice={editInvoice}
      />

      <DeleteModal 
        isOpen={!!invoiceToDelete}
        invoiceId={invoiceToDelete || ''}
        onClose={() => setInvoiceToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}


