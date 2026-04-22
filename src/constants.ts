import { Invoice } from './types';

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'RT3080',
    createdAt: '2023-08-19',
    dueDate: '2023-08-19',
    description: 'Re-branding',
    client: {
      name: 'Jensen Huang',
      email: 'jensenh@mail.com',
      address: '19 Union Terrace, London, E1 3EZ, UK'
    },
    items: [
      { id: '1', name: 'Brand Design', quantity: 1, price: 1800.90 }
    ],
    status: 'Paid',
    total: 1800.90
  },
  {
    id: 'XM9141',
    createdAt: '2023-08-21',
    dueDate: '2023-09-20',
    description: 'Graphic Design',
    client: {
      name: 'Alex Grim',
      email: 'alexgrim@mail.com',
      address: '84 Church Way, Bradford, BD1 9PB, UK'
    },
    items: [
      { id: '1', name: 'Banner Design', quantity: 1, price: 156.00 },
      { id: '2', name: 'Email Design', quantity: 2, price: 200.00 }
    ],
    status: 'Pending',
    total: 556.00
  },
  {
    id: 'RG0314',
    createdAt: '2023-08-24',
    dueDate: '2023-10-01',
    description: 'Website Redesign',
    client: {
      name: 'John Morrison',
      email: 'jm@mail.com',
      address: '77 Abbey Road, London, NW8 9AY, UK'
    },
    items: [
      { id: '1', name: 'UI/UX Design', quantity: 1, price: 2500.00 },
      { id: '2', name: 'Frontend Dev', quantity: 1, price: 3000.00 }
    ],
    status: 'Draft',
    total: 5500.00
  },
  {
    id: 'RT2045',
    createdAt: '2023-07-15',
    dueDate: '2023-07-30',
    description: 'Logo Animation',
    client: {
      name: 'Alyssa Robinson',
      email: 'alyssa@mail.com',
      address: '102 High Street, Edinburgh, EH1 1SG, UK'
    },
    items: [
      { id: '1', name: '3D Animation', quantity: 1, price: 900.00 }
    ],
    status: 'Overdue',
    total: 900.00
  }
];
