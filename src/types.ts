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

export interface Invoice {
  id: string;
  createdAt: string;
  dueDate: string;
  description: string;
  client: Client;
  items: InvoiceItem[];
  status: InvoiceStatus;
  total: number;
}
