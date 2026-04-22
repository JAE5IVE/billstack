export type InvoiceStatus = 'Paid' | 'Pending' | 'Draft' | 'Overdue';

export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Client {
  name: string;
  email: string;
  address: string;
}

export type CurrencyCode = 'GBP' | 'USD' | 'EUR' | 'NGN';

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  GBP: '£',
  USD: '$',
  EUR: '€',
  NGN: '₦'
};

export interface Invoice {
  id: string;
  createdAt: string;
  dueDate: string;
  description: string;
  client: Client;
  items: InvoiceItem[];
  status: InvoiceStatus;
  total: number;
  currency: CurrencyCode;
}
