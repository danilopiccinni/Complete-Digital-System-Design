// Dati mockup ordini per gestionale

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    company: string;
    email: string;
  };
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'shipped';
  items: {
    productId: string;
    productCode: string;
    productName: string;
    quantity: number;
    length: number;
    customizations?: {
      width?: number;
      height?: number;
      doorThickness?: number;
      angle45?: boolean;
      hingeMilling?: boolean;
      lockMilling?: boolean;
    };
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  notes?: string;
}

export const orders: Order[] = [
  {
    id: 'ord001',
    orderNumber: 'AGS-2026-0045',
    customer: {
      id: 'cust001',
      name: 'Mario Rossi',
      company: 'Rossi Costruzioni srl',
      email: 'mario.rossi@rossiconstruzioni.it'
    },
    date: '2026-01-08',
    status: 'processing',
    items: [
      {
        productId: 'p001',
        productCode: 'FL-TCT-2200',
        productName: 'FrameLESS TCT (Tirare)',
        quantity: 8,
        length: 2200,
        customizations: {
          hingeMilling: true,
          lockMilling: true,
          angle45: true
        },
        unitPrice: 245.00,
        total: 1960.00
      },
      {
        productId: 'p012',
        productCode: 'BL-LIGHT60-2000',
        productName: 'Battiscopa LIGHT 60',
        quantity: 25,
        length: 2000,
        unitPrice: 31.00,
        total: 775.00
      },
      {
        productId: 'p021',
        productCode: 'ACC-001',
        productName: 'Staffe di Montaggio (Set 10 pz)',
        quantity: 4,
        length: 0,
        unitPrice: 12.50,
        total: 50.00
      }
    ],
    subtotal: 2785.00,
    tax: 612.70,
    shipping: 45.00,
    total: 3442.70,
    notes: 'Urgente - cantiere aperto'
  },
  {
    id: 'ord002',
    orderNumber: 'AGS-2026-0046',
    customer: {
      id: 'cust002',
      name: 'Laura Bianchi',
      company: 'Studio Architettura Bianchi',
      email: 'l.bianchi@studiobianchi.com'
    },
    date: '2026-01-09',
    status: 'pending',
    items: [
      {
        productId: 'p005',
        productCode: 'FL-PIVOT-2750',
        productName: 'FrameLESS PIVOT',
        quantity: 3,
        length: 2750,
        customizations: {
          width: 1200,
          height: 2700,
          doorThickness: 50
        },
        unitPrice: 389.00,
        total: 1167.00
      },
      {
        productId: 'p019',
        productCode: 'FO-S15-2000',
        productName: 'Fuga Ombra S15',
        quantity: 40,
        length: 2000,
        unitPrice: 20.00,
        total: 800.00
      }
    ],
    subtotal: 1967.00,
    tax: 432.74,
    shipping: 35.00,
    total: 2434.74,
    notes: 'Progetto villa privata - consegna entro 15 giorni'
  },
  {
    id: 'ord003',
    orderNumber: 'AGS-2026-0042',
    customer: {
      id: 'cust003',
      name: 'Giuseppe Verdi',
      company: 'Edil Verdi spa',
      email: 'info@edilverdi.it'
    },
    date: '2026-01-05',
    status: 'shipped',
    items: [
      {
        productId: 'p006',
        productCode: 'TM-TP-2200',
        productName: 'Telaio TP Minimal',
        quantity: 15,
        length: 2200,
        customizations: {
          hingeMilling: true,
          lockMilling: true
        },
        unitPrice: 198.00,
        total: 2970.00
      },
      {
        productId: 'p013',
        productCode: 'BL-LIGHT60-2000',
        productName: 'Battiscopa LIGHT 60',
        quantity: 50,
        length: 2000,
        unitPrice: 31.00,
        total: 1550.00
      },
      {
        productId: 'p014',
        productCode: 'BL-LIGHT80-2000',
        productName: 'Battiscopa LIGHT 80',
        quantity: 30,
        length: 2000,
        unitPrice: 34.50,
        total: 1035.00
      },
      {
        productId: 'p023',
        productCode: 'ACC-003',
        productName: 'Angolo Interno (Set 2 pz)',
        quantity: 20,
        length: 0,
        unitPrice: 6.80,
        total: 136.00
      }
    ],
    subtotal: 5691.00,
    tax: 1252.02,
    shipping: 0.00,
    total: 6943.02,
    notes: 'Spedito il 2026-01-07 - Tracking: IT123456789'
  },
  {
    id: 'ord004',
    orderNumber: 'AGS-2026-0047',
    customer: {
      id: 'cust004',
      name: 'Anna Ferrari',
      company: 'Ferrari Interni',
      email: 'a.ferrari@ferrariinterni.it'
    },
    date: '2026-01-09',
    status: 'pending',
    items: [
      {
        productId: 'p008',
        productCode: 'TC-TL-2200',
        productName: 'Telaio TL con Coprifilo',
        quantity: 6,
        length: 2200,
        customizations: {
          hingeMilling: true,
          lockMilling: true,
          angle45: true
        },
        unitPrice: 289.00,
        total: 1734.00
      },
      {
        productId: 'p022',
        productCode: 'ACC-002',
        productName: 'Rete Anti-Crepa (Rotolo 50m)',
        quantity: 2,
        length: 0,
        unitPrice: 45.00,
        total: 90.00
      }
    ],
    subtotal: 1824.00,
    tax: 401.28,
    shipping: 25.00,
    total: 2250.28
  },
  {
    id: 'ord005',
    orderNumber: 'AGS-2026-0043',
    customer: {
      id: 'cust005',
      name: 'Marco Neri',
      company: 'Neri & Associati',
      email: 'm.neri@neriassociati.com'
    },
    date: '2026-01-06',
    status: 'completed',
    items: [
      {
        productId: 'p016',
        productCode: 'BZ-Z10-2300',
        productName: 'Battiscopa Z10',
        quantity: 100,
        length: 2300,
        unitPrice: 22.50,
        total: 2250.00
      },
      {
        productId: 'p017',
        productCode: 'BZ-Z12-2300',
        productName: 'Battiscopa Z12',
        quantity: 80,
        length: 2300,
        unitPrice: 23.50,
        total: 1880.00
      },
      {
        productId: 'p025',
        productCode: 'ACC-005',
        productName: 'Giunto Lineare (Set 5 pz)',
        quantity: 30,
        length: 0,
        unitPrice: 8.50,
        total: 255.00
      }
    ],
    subtotal: 4385.00,
    tax: 964.70,
    shipping: 50.00,
    total: 5399.70,
    notes: 'Completato - in attesa di spedizione'
  },
  {
    id: 'ord006',
    orderNumber: 'AGS-2026-0048',
    customer: {
      id: 'cust001',
      name: 'Mario Rossi',
      company: 'Rossi Costruzioni srl',
      email: 'mario.rossi@rossiconstruzioni.it'
    },
    date: '2026-01-10',
    status: 'pending',
    items: [
      {
        productId: 'p010',
        productCode: 'TS-REVI20-2200',
        productName: 'REVI20 - Nicchia Filo Muro',
        quantity: 12,
        length: 2200,
        unitPrice: 168.00,
        total: 2016.00
      },
      {
        productId: 'p019',
        productCode: 'FO-S10-2000',
        productName: 'Fuga Ombra S10',
        quantity: 60,
        length: 2000,
        unitPrice: 18.50,
        total: 1110.00
      }
    ],
    subtotal: 3126.00,
    tax: 687.72,
    shipping: 40.00,
    total: 3853.72,
    notes: 'Secondo ordine stesso cantiere'
  }
];

export const orderStats = {
  total: orders.length,
  pending: orders.filter(o => o.status === 'pending').length,
  processing: orders.filter(o => o.status === 'processing').length,
  completed: orders.filter(o => o.status === 'completed').length,
  shipped: orders.filter(o => o.status === 'shipped').length,
  totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
  averageOrderValue: orders.reduce((sum, order) => sum + order.total, 0) / orders.length
};
